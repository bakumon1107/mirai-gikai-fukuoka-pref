import { describe, expect, it } from "vitest";
import {
  buildExchanges,
  type HyakujoExchangeDefaults,
  type HyakujoExchangeDraft,
  parseTimestamp,
} from "./build-exchanges";

const defaults: HyakujoExchangeDefaults = {
  topic: "金銭授受疑惑",
  witness: "証人A",
  answerer: "A",
  answererRole: "証人",
  videoSource: "配信",
  videoUrl: "https://www.youtube.com/watch?v=xxx",
};

const draft: HyakujoExchangeDraft = {
  id: "qa-1",
  at: "01:02:03",
  questioner: "B 委員",
  faction: "会派",
  headline: "見出し",
  summary: "要点",
  qa: [
    ["質問1", "答弁1"],
    ["質問2", "答弁2"],
  ],
  raw: "原文",
};

describe("parseTimestamp", () => {
  it("HH:MM:SS を秒数に変換する", () => {
    expect(parseTimestamp("00:00:00")).toBe(0);
    expect(parseTimestamp("01:02:03")).toBe(3723);
  });

  it.each([
    "1:02:03",
    "02:03",
    "01:60:00",
    "01:00:60",
    "",
  ])("形式が正しくない %s は例外になる", (value) => {
    expect(() => parseTimestamp(value)).toThrow("Invalid timestamp");
  });
});

describe("buildExchanges", () => {
  it("質問と答弁を同じ件数・同じ順で展開し、共通情報を補う", () => {
    const [exchange] = buildExchanges(defaults, [draft]);
    expect(exchange.question.points).toEqual(["質問1", "質問2"]);
    expect(exchange.answer.points).toEqual(["答弁1", "答弁2"]);
    expect(exchange.witness).toBe("証人A");
    expect(exchange.timestamp).toBe("01:02:03");
    expect(exchange.timestampSeconds).toBe(3723);
    expect(exchange.topic).toBe("金銭授受疑惑");
  });

  it("下書きで指定したテーマを優先する", () => {
    const [exchange] = buildExchanges(defaults, [
      { ...draft, topic: "海外視察・公文書改ざん" },
    ]);
    expect(exchange.topic).toBe("海外視察・公文書改ざん");
  });
});
