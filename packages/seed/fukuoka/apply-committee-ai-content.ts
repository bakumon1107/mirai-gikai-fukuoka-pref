/**
 * apply-committee-ai-content.ts
 *
 * AI生成した「わかりやすい表現」「要約」を委員会議事録に反映する。
 * docs/data/committee-minutes/<年>/ai/<DocumentID>.json を読み、
 * - committee_meetings.summary（会議全体の要約）
 * - committee_meeting_topics.summary（議題ごとの要約）
 * - committee_meeting_topics.exchanges（議題ごとの主な質疑）
 * - committee_meetings.speeches の simpleText（旧形式のパッチにあるときだけ）
 * を更新する。
 *
 * 重要: パッチファイルの内容はAI生成物のため、ユーザーの確認を得てから実行すること。
 *
 * 使い方:
 *   cd packages/seed
 *   npx tsx --env-file=../../.env fukuoka/apply-committee-ai-content.ts
 *   npx tsx --env-file=../../.env fukuoka/apply-committee-ai-content.ts --ids 1007652,1007676
 */

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createAdminClient } from "../shared/helper";
import {
  collectSpeakerLabels,
  mergeSimpleTexts,
  type Speech,
} from "./parse-committee-minutes";
import { resolveQuestioners } from "./resolve-questioners";

const TARGET_YEAR = 2026;

const __dirname = dirname(fileURLToPath(import.meta.url));
const AI_DIR = resolve(
  __dirname,
  "../../../docs/data/committee-minutes",
  String(TARGET_YEAR),
  "ai"
);

type AiPatch = {
  documentId: number;
  meetingSummary: string;
  topicSummaries: { topicOrder: number; summary: string }[];
  // 発言ごとの言い換え（旧形式）。新しいパッチには含めない
  speechSimpleTexts?: { voiceNo: number; simpleText: string }[];
  // 議題ごとの主な質疑。sourceVoiceNos は検査と、質問した議員の特定に使う（DBには入れない）
  topicExchanges?: {
    topicOrder: number;
    exchanges: {
      question: string;
      answer: string | null;
      sourceVoiceNos: number[];
    }[];
  }[];
  // 機械抽出で議題が立たない会議（保留質疑・採決など）に手動で議題を与える。
  // 既存の議題は番号ごとに置き換え、足りない分を追加する（冪等）。
  manualTopics?: {
    topicOrder: number;
    title: string;
    summary: string;
    startVoiceNo: number;
    endVoiceNo: number;
  }[];
};

/** 議題の speakers カラム（seed-committee-meetings.ts と同じ形） */
function speakersOf(
  speeches: Speech[],
  startVoiceNo: number,
  endVoiceNo: number
): { label: string }[] {
  return collectSpeakerLabels(speeches, startVoiceNo, endVoiceNo).map(
    (label) => ({ label })
  );
}

/** --ids 1007652,1007676 で対象の会議を絞る（省略時は全パッチ） */
function parseTargetIds(): Set<string> | null {
  const index = process.argv.indexOf("--ids");
  if (index < 0) return null;
  const ids = (process.argv[index + 1] ?? "").split(",").filter(Boolean);
  if (ids.length === 0 || ids.some((id) => !/^\d+$/.test(id))) {
    throw new Error("--ids には DocumentID をカンマ区切りで指定してください");
  }
  return new Set(ids);
}

async function main(): Promise<void> {
  const targetIds = parseTargetIds();
  const supabase = createAdminClient();
  const files = readdirSync(AI_DIR).filter(
    (f) =>
      f.endsWith(".json") &&
      (targetIds === null || targetIds.has(f.replace(/\.json$/, "")))
  );
  if (targetIds !== null && files.length !== targetIds.size) {
    throw new Error(
      `--ids のうちパッチがないものがあります（指定${targetIds.size}件 / 該当${files.length}件）`
    );
  }
  console.log(`AIパッチ: ${files.length}件`);

  for (const file of files) {
    const patch: AiPatch = JSON.parse(readFileSync(join(AI_DIR, file), "utf-8"));

    const { data: meeting, error: fetchError } = await supabase
      .from("committee_meetings")
      .select("id, speeches")
      .eq("source_document_id", patch.documentId)
      .single();
    if (fetchError || !meeting) {
      throw new Error(
        `会議が見つかりません (DocumentID=${patch.documentId}): ${fetchError?.message}`
      );
    }

    // 旧形式のパッチなら発言にsimpleTextを反映する（パッチにない発言の古いsimpleTextは消す）。
    // 新形式のパッチは speeches に触らない
    const speeches = patch.speechSimpleTexts
      ? mergeSimpleTexts(meeting.speeches as Speech[], patch.speechSimpleTexts)
      : (meeting.speeches as Speech[]);

    const { error: updateError } = await supabase
      .from("committee_meetings")
      .update({
        summary: patch.meetingSummary,
        ...(patch.speechSimpleTexts ? { speeches } : {}),
      })
      .eq("id", meeting.id);
    if (updateError) {
      throw new Error(
        `会議の更新に失敗 (DocumentID=${patch.documentId}): ${updateError.message}`
      );
    }

    for (const topic of patch.topicSummaries) {
      const { error: topicError } = await supabase
        .from("committee_meeting_topics")
        .update({ summary: topic.summary })
        .eq("meeting_id", meeting.id)
        .eq("topic_order", topic.topicOrder);
      if (topicError) {
        throw new Error(
          `議題の更新に失敗 (DocumentID=${patch.documentId}, order=${topic.topicOrder}): ${topicError.message}`
        );
      }
    }

    // 手動議題: 番号ごとに、あれば更新・なければ追加する（冪等）。
    // 行は削除しない。議案・予算概要とのひも付けは上書きしない
    let manualCount = 0;
    if (patch.manualTopics && patch.manualTopics.length > 0) {
      const { count, error: countError } = await supabase
        .from("committee_meeting_topics")
        .select("id", { count: "exact", head: true })
        .eq("meeting_id", meeting.id)
        .gt("topic_order", patch.manualTopics.length);
      if (countError) {
        throw new Error(
          `議題数の取得に失敗 (DocumentID=${patch.documentId}): ${countError.message}`
        );
      }
      if ((count ?? 0) > 0) {
        throw new Error(
          `手動議題より既存の議題が多いため中止 (DocumentID=${patch.documentId}): 余る${count}件を確認してください`
        );
      }
      const rows = patch.manualTopics.map((t) => ({
        meeting_id: meeting.id,
        topic_order: t.topicOrder,
        title: t.title,
        summary: t.summary,
        speakers: speakersOf(speeches, t.startVoiceNo, t.endVoiceNo),
        start_voice_no: t.startVoiceNo,
        end_voice_no: t.endVoiceNo,
      }));
      const { error: upsertError } = await supabase
        .from("committee_meeting_topics")
        .upsert(rows, { onConflict: "meeting_id,topic_order" });
      if (upsertError) {
        throw new Error(
          `手動議題の反映に失敗 (DocumentID=${patch.documentId}): ${upsertError.message}`
        );
      }
      manualCount = rows.length;
    }

    // 主な質疑。議題の行（手動議題を含む）ができたあとに入れる
    let exchangeCount = 0;
    for (const topic of patch.topicExchanges ?? []) {
      const exchanges = topic.exchanges.map(
        ({ question, answer, sourceVoiceNos }) => {
          const questioners = resolveQuestioners(speeches, sourceVoiceNos);
          if (questioners.length === 0) {
            console.warn(
              `質問した議員が分かりません（名前なしで反映）: DocumentID=${patch.documentId}, 議題${topic.topicOrder}「${question}」`
            );
          }
          return { question, answer, questioners };
        }
      );
      const { data: updated, error: exchangesError } = await supabase
        .from("committee_meeting_topics")
        .update({ exchanges })
        .eq("meeting_id", meeting.id)
        .eq("topic_order", topic.topicOrder)
        .select("id");
      if (exchangesError || updated?.length !== 1) {
        throw new Error(
          `主な質疑の更新に失敗 (DocumentID=${patch.documentId}, order=${topic.topicOrder}): ${exchangesError?.message ?? "該当する議題がありません"}`
        );
      }
      exchangeCount += exchanges.length;
    }

    console.log(
      `反映: DocumentID=${patch.documentId}（議題${patch.topicSummaries.length}件更新` +
        (manualCount > 0 ? `・手動議題${manualCount}件反映` : "") +
        `・質疑${exchangeCount}組・発言${patch.speechSimpleTexts?.length ?? 0}件）`
    );
  }

  console.log("完了");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
