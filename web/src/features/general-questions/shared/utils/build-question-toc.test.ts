import { describe, expect, it } from "vitest";
import type { GeneralQuestionTopic } from "../types";
import { buildQuestionToc } from "./build-question-toc";
import { GROUPING_THRESHOLD } from "./group-question-topics";

const topic = (title: string, category?: string): GeneralQuestionTopic => ({
  title,
  question_summary: `${title}の質問`,
  answer_summary: `${title}の答弁`,
  answerer_role: "知事",
  answerer_name: "",
  category,
});

describe("buildQuestionToc", () => {
  it("項目が少ない質問は、項目をそのまま並べる", () => {
    expect(buildQuestionToc([topic("A"), topic("B")])).toEqual([
      { id: "topic-1", label: "A" },
      { id: "topic-2", label: "B" },
    ]);
  });

  it("項目が多い質問は、分野と件数を並べる", () => {
    const topics = Array.from({ length: GROUPING_THRESHOLD }, (_, i) =>
      topic(`項目${i}`, i === 0 ? "行政・県政" : "健康・医療")
    );
    expect(buildQuestionToc(topics)).toEqual([
      { id: "field-1", label: "行政・県政", note: "1件" },
      {
        id: "field-2",
        label: "健康・医療",
        note: `${GROUPING_THRESHOLD - 1}件`,
      },
    ]);
  });

  it("項目が1つ以下なら目次を出さない", () => {
    expect(buildQuestionToc([topic("A")])).toEqual([]);
    expect(buildQuestionToc([])).toEqual([]);
  });

  it("分野が1つにまとまるなら目次を出さない", () => {
    const topics = Array.from({ length: GROUPING_THRESHOLD }, (_, i) =>
      topic(`項目${i}`, "健康・医療")
    );
    expect(buildQuestionToc(topics)).toEqual([]);
  });
});
