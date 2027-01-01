import { describe, expect, it } from "vitest";
import {
  countQuestioners,
  filterTopicsByQuestioner,
} from "./filter-topics-by-questioner";

const exchange = (question: string, ...questioners: string[]) => ({
  question,
  answer: "答",
  questioners,
});

const topics = [
  { id: "a", exchanges: [exchange("1", "山田"), exchange("2", "佐藤")] },
  { id: "b", exchanges: [exchange("3", "佐藤", "山田")] },
  { id: "c", exchanges: [exchange("4")] },
  { id: "d", exchanges: [] },
  { id: "e", exchanges: [exchange("5", "鈴木")] },
];

describe("countQuestioners", () => {
  it("最初に質問した順に、件数をつけて返す", () => {
    expect(countQuestioners(topics)).toEqual([
      { name: "山田", count: 2 },
      { name: "佐藤", count: 2 },
      { name: "鈴木", count: 1 },
    ]);
  });

  it("議員名がなければ空を返す", () => {
    expect(countQuestioners([topics[2], topics[3]])).toEqual([]);
  });
});

describe("filterTopicsByQuestioner", () => {
  it("その議員の質疑だけを残し、質疑の残らない議題は除く", () => {
    const filtered = filterTopicsByQuestioner(topics, "山田");
    expect(
      filtered.map((t) => [t.id, t.exchanges.map((e) => e.question)])
    ).toEqual([
      ["a", ["1"]],
      ["b", ["3"]],
    ]);
  });

  it("null なら、質疑のない議題も含めてすべて返す", () => {
    expect(filterTopicsByQuestioner(topics, null)).toEqual(topics);
  });
});
