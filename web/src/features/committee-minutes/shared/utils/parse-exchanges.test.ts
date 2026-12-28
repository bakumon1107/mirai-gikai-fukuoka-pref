import { describe, expect, it } from "vitest";
import { parseExchanges } from "./parse-exchanges";

describe("parseExchanges", () => {
  it("問答をそのままの順で返す", () => {
    expect(
      parseExchanges([
        { question: "問1", answer: "答1" },
        { question: "問2", answer: "答2" },
      ])
    ).toEqual([
      { question: "問1", answer: "答1" },
      { question: "問2", answer: "答2" },
    ]);
  });

  it("答弁がない・空のものは意見・要望として answer を null にする", () => {
    expect(
      parseExchanges([
        { question: "意見1", answer: null },
        { question: "意見2" },
        { question: "意見3", answer: "  " },
      ])
    ).toEqual([
      { question: "意見1", answer: null },
      { question: "意見2", answer: null },
      { question: "意見3", answer: null },
    ]);
  });

  it("カラムがない・配列でないときは空を返す", () => {
    expect(parseExchanges(undefined)).toEqual([]);
    expect(parseExchanges(null)).toEqual([]);
    expect(parseExchanges({ question: "問" })).toEqual([]);
  });

  it("質問文のない要素や形の違う要素は捨てる", () => {
    expect(
      parseExchanges([null, "問", { answer: "答" }, { question: " " }])
    ).toEqual([]);
  });
});
