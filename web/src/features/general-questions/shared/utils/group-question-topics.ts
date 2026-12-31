import type { GeneralQuestionTopic } from "../types";
import { assignCategory } from "./build-topic-groups";

/**
 * この件数以上の項目がある質問は、分野ごとにまとめて表示する。
 * 一般質問は多くて8項目、代表質問は20項目を超えるため、その間に置く。
 */
export const GROUPING_THRESHOLD = 10;

export type QuestionTopicGroup = {
  label: string;
  topics: GeneralQuestionTopic[];
};

export function shouldGroupTopics(topics: GeneralQuestionTopic[]): boolean {
  return topics.length >= GROUPING_THRESHOLD;
}

/**
 * 1人の質問項目を分野ごとにまとめる。
 * 分野は最初に出てきた順、分野の中は質問された順に並べ、「その他」は最後に置く。
 */
export function groupQuestionTopics(
  topics: GeneralQuestionTopic[]
): QuestionTopicGroup[] {
  const byLabel = new Map<string, GeneralQuestionTopic[]>();
  for (const topic of topics) {
    const label = topic.category || assignCategory(topic.title).label;
    const list = byLabel.get(label);
    if (list) {
      list.push(topic);
    } else {
      byLabel.set(label, [topic]);
    }
  }

  const groups = [...byLabel].map(([label, list]) => ({ label, topics: list }));
  return [
    ...groups.filter((g) => g.label !== "その他"),
    ...groups.filter((g) => g.label === "その他"),
  ];
}
