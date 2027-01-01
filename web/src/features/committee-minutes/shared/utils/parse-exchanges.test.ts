import { describe, expect, it } from "vitest";
import { parseExchanges } from "./parse-exchanges";

describe("parseExchanges", () => {
  it("問答と質問した議員をそのままの順で返す", () => {
    expect(
      parseExchanges([
        { question: "問1", answer: "答1", questioners: ["山田太郎"] },
        { question: "問2", answer: "答2", questioners: ["山田", "佐藤"] },
      ])
    ).toEqual([
      { question: "問1", answer: "答1", questioners: ["山田太郎"] },
      { question: "問2", answer: "答2", questioners: ["山田", "佐藤"] },
    ]);
  });

  it("議員名がない・形が違うときは空にする", () => {
    expect(
      parseExchanges([
        { question: "問1", answer: "答1" },
        { question: "問2", answer: "答2", questioners: "山田" },
        { question: "問3", answer: "答3", questioners: [null, " ", "佐藤"] },
      ]).map((e) => e.questioners)
    ).toEqual([[], [], ["佐藤"]]);
  });

  it("答弁がない・空のものは意見・要望として answer を null にする", () => {
    expect(
      parseExchanges([
        { question: "意見1", answer: null },
        { question: "意見2" },
        { question: "意見3", answer: "  " },
      ]).map((e) => e.answer)
    ).toEqual([null, null, null]);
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
