/**
 * fix-minutes-source-urls.ts
 *
 * 会議録検索システムのリニューアル（2026年）で切れた・未登録だった出典URLを直す。
 *
 * - 委員会51件: 旧サイトのURL（/index.php/...DocumentID=）が404になっている。
 *   新サイトではIDが振り直されており、旧IDをそのまま当てはめると別の会議が開くため、
 *   開催日と委員会名で引き直し、本文が一致することを確かめた対応表を使う
 * - 令和7年12月定例会の一般質問21件: source_url が未登録
 *
 * 使い方（既定は確認のみ。--apply で書き込む）:
 *   cd packages/seed
 *   npx tsx --env-file=../../.env fukuoka/fix-minutes-source-urls.ts
 *   npx tsx --env-file=../../.env fukuoka/fix-minutes-source-urls.ts --apply
 */

import { createAdminClient } from "../shared/helper";
import { buildNewSourceUrl } from "./parse-committee-minutes";

/** committee_meetings.source_document_id → 新サイトの文書Id */
const COMMITTEE_DOCUMENT_IDS: [number, number][] = [
  [4575, 4575],
  [4576, 4576],
  [4577, 4577],
  [4578, 4578],
  [4579, 4579],
  [4580, 4581],
  [4688, 6329],
  [4689, 6330],
  [4690, 6331],
  [4691, 6332],
  [4982, 4873],
  [4983, 4874],
  [4984, 4875],
  [4985, 4876],
  [4986, 4877],
  [5175, 5067],
  [5176, 5068],
  [5177, 5069],
  [5178, 5070],
  [5179, 5071],
  [5436, 5328],
  [5437, 5329],
  [5438, 5330],
  [5439, 5331],
  [5697, 5589],
  [5698, 5590],
  [5699, 5591],
  [5700, 5592],
  [5701, 5593],
  [5950, 5842],
  [5951, 5843],
  [5952, 5844],
  [6235, 6127],
  [6236, 6128],
  [6237, 6129],
  [6618, 6621],
  [6645, 6648],
  [6658, 6661],
  [6682, 6686],
  [6683, 6687],
  [6698, 6696],
  [6722, 6720],
  [6723, 6721],
  [7384, 7388],
  [7385, 7389],
  [7386, 7390],
  [7387, 7391],
  [7388, 7392],
  [7389, 7393],
  [7390, 7394],
  [7391, 7395],
];

/** 令和7年12月定例会の本文。session_day → 新サイトの文書Id */
const QUESTION_SESSION_SLUG = "r7-12";
const QUESTION_DOCUMENT_IDS: [number, number][] = [
  [11, 4005],
  [12, 4008],
];

async function main(): Promise<void> {
  const apply = process.argv.includes("--apply");
  const supabase = createAdminClient();
  console.log(apply ? "書き込みモード" : "確認のみ（--apply で書き込み）");

  let meetings = 0;
  for (const [sourceDocumentId, newId] of COMMITTEE_DOCUMENT_IDS) {
    const { data, error } = await supabase
      .from("committee_meetings")
      .select("id, source_url")
      .eq("source_document_id", sourceDocumentId)
      .maybeSingle();
    if (error) {
      throw new Error(`取得に失敗 (${sourceDocumentId}): ${error.message}`);
    }
    const sourceUrl = buildNewSourceUrl(newId);
    if (!data || data.source_url === sourceUrl) continue;

    if (apply) {
      const { error: updateError } = await supabase
        .from("committee_meetings")
        .update({ source_url: sourceUrl })
        .eq("id", data.id);
      if (updateError) {
        throw new Error(
          `更新に失敗 (${sourceDocumentId}): ${updateError.message}`
        );
      }
    }
    meetings++;
  }

  const { data: session, error: sessionError } = await supabase
    .from("council_sessions")
    .select("id")
    .eq("slug", QUESTION_SESSION_SLUG)
    .maybeSingle();
  if (sessionError) {
    throw new Error(`定例会の取得に失敗: ${sessionError.message}`);
  }

  let questions = 0;
  for (const [sessionDay, newId] of session ? QUESTION_DOCUMENT_IDS : []) {
    // 登録済みのURLは上書きしない
    const { data, error } = await supabase
      .from("general_questions")
      .select("id")
      .eq("council_session_id", session?.id ?? "")
      .eq("session_day", sessionDay)
      .is("source_url", null);
    if (error) {
      throw new Error(`質問の取得に失敗 (${sessionDay}日): ${error.message}`);
    }
    if (apply && data.length > 0) {
      const { error: updateError } = await supabase
        .from("general_questions")
        .update({ source_url: buildNewSourceUrl(newId) })
        .is("source_url", null)
        .in(
          "id",
          data.map((q) => q.id)
        );
      if (updateError) {
        throw new Error(
          `質問の更新に失敗 (${sessionDay}日): ${updateError.message}`
        );
      }
    }
    questions += data.length;
  }

  console.log(
    `${apply ? "更新" : "更新対象"}: 委員会${meetings}件 / 一般質問${questions}件`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
