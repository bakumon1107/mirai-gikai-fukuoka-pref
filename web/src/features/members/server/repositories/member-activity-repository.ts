import "server-only";
import { createAdminClient } from "@mirai-gikai/supabase";
import { parseExchanges } from "@/features/committee-minutes/shared/utils/parse-exchanges";
import type { MemberQuestion } from "../../shared/types";
import {
  type MemberTopicRow,
  normalizeMemberName,
} from "../../shared/utils/member-utils";

/** 1回の取得件数。PostgREST の `max_rows`（1000）以下にすること */
const PAGE_SIZE = 500;

type Page<T> = { data: T[] | null; error: { message: string } | null };

/** max_rows で黙って打ち切られないよう、最後のページまで取得する */
async function fetchAll<T>(
  label: string,
  fetchPage: (from: number, to: number) => PromiseLike<Page<T>>
): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const { data, error } = await fetchPage(
      rows.length,
      rows.length + PAGE_SIZE - 1
    );
    if (error) {
      throw new Error(`${label}の取得に失敗しました: ${error.message}`);
    }
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) return rows;
  }
}

/** 公開済みの質問すべての質問者名 */
export async function findAllQuestionerNames(): Promise<string[]> {
  const supabase = createAdminClient();
  const rows = await fetchAll("質問者", (from, to) =>
    supabase
      .from("general_questions")
      .select("questioner_name")
      .eq("publish_status", "published")
      .order("id")
      .range(from, to)
  );
  return rows.map((row) => row.questioner_name);
}

/** 公開済みの委員会の質疑すべてについて、質問した議員の氏名 */
export async function findAllExchangeQuestioners(): Promise<string[][]> {
  const supabase = createAdminClient();
  const rows = await fetchAll("委員会の質疑", (from, to) =>
    supabase
      .from("committee_meeting_topics")
      .select("exchanges, committee_meetings!inner(publish_status)")
      .eq("committee_meetings.publish_status", "published")
      .order("id")
      .range(from, to)
  );
  return rows.flatMap((row) =>
    parseExchanges(row.exchanges).map((e) => e.questioners)
  );
}

/** 1人の議員の、本会議での質問 */
export async function findQuestionsByMember(
  name: string
): Promise<MemberQuestion[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("general_questions")
    .select("id, question_type, topics, council_sessions(name, start_date)")
    .eq("publish_status", "published")
    .in("questioner_name", [name, normalizeMemberName(name)]);
  if (error) {
    throw new Error(`議員の質問の取得に失敗しました: ${error.message}`);
  }
  return (data ?? []).map((row) => ({
    id: row.id,
    questionType: row.question_type,
    sessionName: row.council_sessions?.name ?? null,
    sessionStartDate: row.council_sessions?.start_date ?? null,
    topicTitles: Array.isArray(row.topics)
      ? (row.topics as { title?: string }[]).flatMap((t) => t.title ?? [])
      : [],
  }));
}

/** 1人の議員が質問した、委員会の議題 */
export async function findTopicsByMember(
  name: string
): Promise<MemberTopicRow[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("committee_meeting_topics")
    .select(
      "topic_order, title, exchanges, committee_meetings!inner(source_document_id, committee_name, committee_slug, meeting_date, publish_status)"
    )
    .eq("committee_meetings.publish_status", "published")
    // jsonb の配列に「questioners にこの氏名を含む要素」があるものだけ
    .contains(
      "exchanges",
      JSON.stringify([{ questioners: [normalizeMemberName(name)] }])
    );
  if (error) {
    throw new Error(`議員の委員会質疑の取得に失敗しました: ${error.message}`);
  }
  return (data ?? []).map((row) => ({
    documentId: row.committee_meetings.source_document_id,
    committeeName: row.committee_meetings.committee_name,
    committeeSlug: row.committee_meetings.committee_slug,
    meetingDate: row.committee_meetings.meeting_date,
    topicOrder: row.topic_order,
    title: row.title,
    exchanges: parseExchanges(row.exchanges),
  }));
}
