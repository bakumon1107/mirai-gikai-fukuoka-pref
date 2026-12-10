import { describe, expect, it } from "vitest";
import type { HyakujoExchange } from "../types";
import { extractQuestioners, filterHyakujoExchanges } from "./filter-exchanges";

const SAMPLE_EXCHANGES: HyakujoExchange[] = [
  {
    id: "qa-1",
    topic: "金銭授受疑惑",
    witness: "中尾正幸 元県議",
    timestamp: "32:25",
    timestampSeconds: 1945,
    videoSource: "RKB毎日放送NEWS YouTube配信",
    videoUrl: "https://www.youtube.com/watch?v=h9Fxq4HaaPY",
    headline: "2019年10月15日の録音音声と「荷物」の意味",
    oneLineSummary: "自身の声と認めつつ、荷物は会派寄付の相談だったと説明。",
    question: {
      speaker: "神崎聡 副委員長・栗原悠次 委員",
      faction: "同志・挑戦・創造の会",
      points: ["録音は自身の声に間違いないか"],
    },
    answer: {
      speaker: "中尾正幸",
      role: "証人（前副議長・元議長）",
      points: ["自身の声に間違いない。ワインやお酒とごまかした。"],
    },
    rawTranscript: "「荷物大きいけん」「大金やけんね」と発言。",
  },
  {
    id: "qa-2",
    topic: "海外視察・公文書改ざん",
    witness: "委員会運営・次回日程",
    timestamp: "06:48:40",
    timestampSeconds: 24520,
    videoSource: "RKB毎日放送NEWS YouTube配信",
    videoUrl: "https://www.youtube.com/watch?v=h9Fxq4HaaPY",
    headline: "第7回（12/18）海外活動の証人尋問予定",
    oneLineSummary:
      "公文書偽造問題を受けた海外活動に関する証人6名の尋問を予定。",
    question: {
      speaker: "堀大助 委員長",
      faction: "新政会福岡県議団",
      points: ["12月18日に証人6名の尋問を実施予定"],
    },
    answer: {
      speaker: "百条委員会",
      role: "委員会決定",
      points: ["各部会で主担当委員を決定する"],
    },
    rawTranscript: "第7回は海外活動に係る証人尋問を実施予定。",
  },
];

describe("extractQuestioners", () => {
  it("複数質問者を「・」で分割して重複排除した一覧を返す", () => {
    expect(extractQuestioners(SAMPLE_EXCHANGES)).toEqual([
      "神崎聡 副委員長",
      "栗原悠次 委員",
      "堀大助 委員長",
    ]);
  });
});

describe("filterHyakujoExchanges", () => {
  it("フィルター未指定なら全件返す", () => {
    const result = filterHyakujoExchanges(SAMPLE_EXCHANGES, {
      keyword: "",
      witness: "all",
      questioner: "all",
      topic: "all",
    });
    expect(result).toHaveLength(2);
  });

  it("証人で絞り込める", () => {
    const result = filterHyakujoExchanges(SAMPLE_EXCHANGES, {
      keyword: "",
      witness: "中尾正幸 元県議",
      questioner: "all",
      topic: "all",
    });
    expect(result.map((r) => r.id)).toEqual(["qa-1"]);
  });

  it("質問者（連名を含む）で絞り込める", () => {
    const result = filterHyakujoExchanges(SAMPLE_EXCHANGES, {
      keyword: "",
      witness: "all",
      questioner: "栗原悠次 委員",
      topic: "all",
    });
    expect(result.map((r) => r.id)).toEqual(["qa-1"]);
  });

  it("調査テーマで絞り込める", () => {
    const result = filterHyakujoExchanges(SAMPLE_EXCHANGES, {
      keyword: "",
      witness: "all",
      questioner: "all",
      topic: "海外視察・公文書改ざん",
    });
    expect(result.map((r) => r.id)).toEqual(["qa-2"]);
  });

  it("キーワードで原文や答弁を含めて横断検索できる", () => {
    expect(
      filterHyakujoExchanges(SAMPLE_EXCHANGES, {
        keyword: "大金やけんね",
        witness: "all",
        questioner: "all",
        topic: "all",
      }).map((r) => r.id)
    ).toEqual(["qa-1"]);

    expect(
      filterHyakujoExchanges(SAMPLE_EXCHANGES, {
        keyword: "  公文書偽造  ",
        witness: "all",
        questioner: "all",
        topic: "all",
      }).map((r) => r.id)
    ).toEqual(["qa-2"]);
  });
});
