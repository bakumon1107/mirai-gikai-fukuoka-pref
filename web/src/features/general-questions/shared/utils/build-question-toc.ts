import type { GeneralQuestionTopic } from "../types";
import {
  groupQuestionTopics,
  shouldGroupTopics,
} from "./group-question-topics";

/** 分野の折りたたみに付ける id（0始まりの並び順から作る） */
export function questionGroupAnchor(index: number): string {
  return `field-${index + 1}`;
}

/** 質問項目に付ける id（0始まりの並び順から作る） */
export function questionTopicAnchor(index: number): string {
  return `topic-${index + 1}`;
}

/**
 * 質問詳細ページの目次。分野でまとめて表示する質問は分野、それ以外は項目を並べる。
 * 項目が1つだけなら目次は不要なので空にする。
 */
export function buildQuestionToc(
  topics: GeneralQuestionTopic[]
): { id: string; label: string; note?: string }[] {
  const items = shouldGroupTopics(topics)
    ? groupQuestionTopics(topics).map((group, i) => ({
        id: questionGroupAnchor(i),
        label: group.label,
        note: `${group.topics.length}件`,
      }))
    : topics.map((topic, i) => ({
        id: questionTopicAnchor(i),
        label: topic.title,
      }));

  return items.length > 1 ? items : [];
}
