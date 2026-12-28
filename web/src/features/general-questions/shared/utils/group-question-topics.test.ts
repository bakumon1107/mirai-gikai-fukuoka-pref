import { describe, expect, it } from "vitest";
import type { GeneralQuestionTopic } from "../types";
import {
  GROUPING_THRESHOLD,
  groupQuestionTopics,
  shouldGroupTopics,
} from "./group-question-topics";

const topic = (
  title: string,
  category?: string | null
): GeneralQuestionTopic => ({
  title,
  question_summary: `${title}の質問`,
  answer_summary: `${title}の答弁`,
  answerer_role: "知事",
  answerer_name: "",
  category,
});

describe("groupQuestionTopics", () => {
  it("離れた項目も同じ分野にまとめ、分野は最初に出た順に並べる", () => {
    const groups = groupQuestionTopics([
      topic("A", "健康・医療"),
      topic("B", "行政・県政"),
      topic("C", "健康・医療"),
    ]);

    expect(groups.map((g) => [g.label, g.topics.map((t) => t.title)])).toEqual([
      ["健康・医療", ["A", "C"]],
      ["行政・県政", ["B"]],
    ]);
  });

  it("「その他」は最後に置く", () => {
    const groups = groupQuestionTopics([
      topic("A", "その他"),
      topic("B", "行政・県政"),
    ]);
    expect(groups.map((g) => g.label)).toEqual(["行政・県政", "その他"]);
  });

  it("分野がない項目はタイトルから判定する", () => {
    const groups = groupQuestionTopics([
      topic("副首都の実現"),
      topic("該当する語のない項目", null),
    ]);
    expect(groups.map((g) => g.label)).toEqual(["行政・県政", "その他"]);
  });

  it("項目がなければ空を返す", () => {
    expect(groupQuestionTopics([])).toEqual([]);
  });
});

describe("shouldGroupTopics", () => {
  it("しきい値以上でまとめる", () => {
    const topics = (n: number) =>
      Array.from({ length: n }, (_, i) => topic(`項目${i}`));
    expect(shouldGroupTopics(topics(GROUPING_THRESHOLD - 1))).toBe(false);
    expect(shouldGroupTopics(topics(GROUPING_THRESHOLD))).toBe(true);
  });
});
