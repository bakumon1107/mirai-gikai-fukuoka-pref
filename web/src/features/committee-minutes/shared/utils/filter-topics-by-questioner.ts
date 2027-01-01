import type { CommitteeExchange } from "../types";

type TopicLike = { exchanges: CommitteeExchange[] };

/** 質問した議員と、その質疑の件数。最初に質問した順に並べる */
export function countQuestioners(
  topics: TopicLike[]
): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const topic of topics) {
    for (const exchange of topic.exchanges) {
      for (const name of exchange.questioners) {
        counts.set(name, (counts.get(name) ?? 0) + 1);
      }
    }
  }
  return [...counts].map(([name, count]) => ({ name, count }));
}

/**
 * 1人の議員の質疑だけに絞る。質疑の残らない議題は除く。
 * null なら絞り込まない（質疑のない議題も残す）。
 */
export function filterTopicsByQuestioner<T extends TopicLike>(
  topics: T[],
  name: string | null
): T[] {
  if (name === null) return topics;
  return topics.flatMap((topic) => {
    const exchanges = topic.exchanges.filter((e) =>
      e.questioners.includes(name)
    );
    return exchanges.length > 0 ? [{ ...topic, exchanges }] : [];
  });
}
