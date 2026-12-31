import "server-only";
import { createAdminClient } from "@mirai-gikai/supabase";
import type {
  CommitteeArchive,
  CommitteeMeetingDetail,
  CommitteeMeetingSummary,
  CommitteeMeetingTopic,
} from "../../shared/types";
import { parseExchanges } from "../../shared/utils/parse-exchanges";

type TopicRow = {
  id: string;
  topic_order: number;
  title: string;
  summary: string | null;
  discussion_summary: string | null;
  speakers: unknown;
  start_voice_no: number | null;
  end_voice_no: number | null;
  /** 主な質疑。詳細取得でのみ載せる（マイグレーション適用前は undefined） */
  exchanges?: unknown;
};

type MeetingRow = {
  id: string;
  committee_name: string;
  committee_slug: string;
  meeting_date: string;
  title: string;
  source_document_id: number;
  source_url: string;
  summary: string | null;
  /** 生成列。取得していない経路では undefined */
  speech_count?: number | null;
  committee_meeting_topics: TopicRow[];
};

function mapTopics(rows: TopicRow[]): CommitteeMeetingTopic[] {
  return [...rows]
    .sort((a, b) => a.topic_order - b.topic_order)
    .map((t) => ({
      id: t.id,
      topicOrder: t.topic_order,
      title: t.title,
      summary: t.summary,
      discussionSummary: t.discussion_summary,
      speakers: Array.isArray(t.speakers)
        ? (t.speakers as { label: string }[])
        : [],
      startVoiceNo: t.start_voice_no,
      endVoiceNo: t.end_voice_no,
    }));
}

function mapSummary(row: MeetingRow): CommitteeMeetingSummary {
  return {
    id: row.id,
    committeeName: row.committee_name,
    committeeSlug: row.committee_slug,
    meetingDate: row.meeting_date,
    title: row.title,
    sourceDocumentId: row.source_document_id,
    sourceUrl: row.source_url,
    summary: row.summary,
    topics: mapTopics(row.committee_meeting_topics ?? []),
    speechCount: row.speech_count ?? null,
  };
}

/**
 * テーブル未作成による失敗か（マイグレーション適用前の環境）。
 * この場合のみ「データなし」として扱い、それ以外のDB障害はエラーとして伝播させる。
 */
function isMissingTableError(error: { code?: string | null }): boolean {
  // 42P01: undefined_table / PGRST205: スキーマキャッシュにテーブルなし
  return error.code === "42P01" || error.code === "PGRST205";
}

// speeches（全発言本文）は載せない。件数は生成列 speech_count から取る
const MEETING_COLUMNS = `
  id,
  committee_name,
  committee_slug,
  meeting_date,
  title,
  source_document_id,
  source_url,
  summary,
  speech_count
` as const;

// 一覧では使わない主な質疑（exchanges）を載せないよう、議題の列を明示する
const LIST_SELECT = `
  ${MEETING_COLUMNS},
  committee_meeting_topics (
    id,
    topic_order,
    title,
    summary,
    discussion_summary,
    speakers,
    start_voice_no,
    end_voice_no
  )
` as const;

// exchanges を列名で指定すると、マイグレーション適用前の環境で取得が失敗するため * にする
const DETAIL_SELECT = `
  ${MEETING_COLUMNS},
  committee_meeting_topics (*)
` as const;

export async function findAllMeetings(): Promise<CommitteeMeetingSummary[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("committee_meetings")
    .select(LIST_SELECT)
    .eq("publish_status", "published")
    .order("meeting_date", { ascending: false });

  if (error) {
    if (isMissingTableError(error)) return [];
    throw new Error(`委員会会議の取得に失敗しました: ${error.message}`);
  }
  return (data ?? []).map((row) => mapSummary(row as unknown as MeetingRow));
}

export async function findMeetingsBySlug(
  slug: string
): Promise<CommitteeMeetingSummary[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("committee_meetings")
    .select(LIST_SELECT)
    .eq("committee_slug", slug)
    .eq("publish_status", "published")
    .order("meeting_date", { ascending: false });

  if (error) {
    if (isMissingTableError(error)) return [];
    throw new Error(`委員会会議の取得に失敗しました: ${error.message}`);
  }
  return (data ?? []).map((row) => mapSummary(row as unknown as MeetingRow));
}

export async function findMeetingByDocumentId(
  documentId: number
): Promise<CommitteeMeetingDetail | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("committee_meetings")
    .select(DETAIL_SELECT)
    .eq("source_document_id", documentId)
    .eq("publish_status", "published")
    .maybeSingle();

  if (error) {
    if (isMissingTableError(error)) return null;
    throw new Error(`委員会会議の取得に失敗しました: ${error.message}`);
  }
  if (!data) return null;

  const row = data as unknown as MeetingRow;
  const exchangesByTopicId = new Map(
    (row.committee_meeting_topics ?? []).map((t) => [
      t.id,
      parseExchanges(t.exchanges),
    ])
  );
  const summary = mapSummary(row);
  return {
    ...summary,
    topics: summary.topics.map((topic) => ({
      ...topic,
      exchanges: exchangesByTopicId.get(topic.id) ?? [],
    })),
  };
}

/** 会議データから委員会の一覧（最新開催日つき）を組み立てる */
export function buildArchives(
  meetings: CommitteeMeetingSummary[]
): CommitteeArchive[] {
  const bySlug = new Map<string, CommitteeMeetingSummary[]>();
  for (const m of meetings) {
    const list = bySlug.get(m.committeeSlug) ?? [];
    list.push(m);
    bySlug.set(m.committeeSlug, list);
  }
  return [...bySlug.entries()].map(([slug, list]) => {
    // 一覧は開催日降順なので先頭が最新。名称は最新開催時のものを使う
    const latest = list[0];
    return {
      slug,
      name: latest.committeeName,
      meetingCount: list.length,
      latestMeetingDate: latest.meetingDate,
    };
  });
}
