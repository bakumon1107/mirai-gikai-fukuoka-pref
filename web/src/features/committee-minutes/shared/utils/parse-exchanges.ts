import type { CommitteeExchange } from "../types";

function toText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 ? text : null;
}

/**
 * DBのjsonb（committee_meeting_topics.exchanges）を表示用の問答に変換する。
 *
 * マイグレーション適用前は undefined が来るため、配列でなければ空として扱う。
 * 質問文のない要素は表示できないので捨てる。答弁のないものは意見・要望。
 * 議員名（questioners）は後から足した項目なので、なければ空にする。
 */
export function parseExchanges(value: unknown): CommitteeExchange[] {
  if (!Array.isArray(value)) return [];

  const exchanges: CommitteeExchange[] = [];
  for (const item of value) {
    if (typeof item !== "object" || item === null) continue;
    const { question, answer, questioners } = item as Record<string, unknown>;
    const questionText = toText(question);
    if (!questionText) continue;
    exchanges.push({
      question: questionText,
      answer: toText(answer),
      questioners: Array.isArray(questioners)
        ? questioners.flatMap((name) => toText(name) ?? [])
        : [],
    });
  }
  return exchanges;
}
