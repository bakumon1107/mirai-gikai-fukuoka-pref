import type { HyakujoExchange, HyakujoTopic } from "../types";

export interface HyakujoExchangeFilter {
  keyword: string;
  witness: string;
  questioner: string;
  topic: HyakujoTopic | "all";
}

/**
 * やり取り一覧から個別の質問者名リストを抽出する。
 * `"A委員・B委員"` のように複数名が連結されている場合は `・` で分割して重複排除する。
 */
export function extractQuestioners(
  exchanges: readonly HyakujoExchange[]
): string[] {
  const unique = new Set<string>();
  for (const exchange of exchanges) {
    const names = exchange.question.speaker
      .split("・")
      .map((name) => name.trim())
      .filter((name) => name.length > 0);
    for (const name of names) {
      unique.add(name);
    }
  }
  return Array.from(unique);
}

/**
 * やり取り一覧をキーワード・証人・質問者・調査テーマで絞り込む。
 * キーワードは見出し・要点・質問・答弁・証人名・文字起こし原文を横断検索する。
 */
export function filterHyakujoExchanges(
  exchanges: readonly HyakujoExchange[],
  filter: HyakujoExchangeFilter
): HyakujoExchange[] {
  const normalizedKeyword = filter.keyword.trim().toLowerCase();

  return exchanges.filter((exchange) => {
    if (filter.topic !== "all" && exchange.topic !== filter.topic) {
      return false;
    }

    if (filter.witness !== "all" && exchange.witness !== filter.witness) {
      return false;
    }

    if (filter.questioner !== "all") {
      const speakers = exchange.question.speaker
        .split("・")
        .map((name) => name.trim());
      if (!speakers.includes(filter.questioner)) {
        return false;
      }
    }

    if (normalizedKeyword.length === 0) {
      return true;
    }

    const searchableText = [
      exchange.headline,
      exchange.oneLineSummary,
      exchange.witness,
      exchange.topic,
      exchange.question.speaker,
      exchange.question.faction,
      ...exchange.question.points,
      exchange.answer.speaker,
      exchange.answer.role,
      ...exchange.answer.points,
      exchange.note ?? "",
      exchange.rawTranscript,
    ]
      .join("\n")
      .toLowerCase();

    return searchableText.includes(normalizedKeyword);
  });
}
