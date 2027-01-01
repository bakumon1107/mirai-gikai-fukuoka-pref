import { describe, expect, it } from "vitest";
import type { Member } from "../types";
import {
  buildMemberSlugs,
  countActivities,
  filterMembers,
  groupByMeeting,
  listByCount,
  type MemberTopicRow,
  sortQuestions,
} from "./member-utils";

const member = (name: string, extra: Partial<Member> = {}): Member => ({
  slug: name,
  name,
  nameKana: "",
  district: null,
  party: null,
  termCount: null,
  committees: [],
  officialUrl: "",
  ...extra,
});

describe("buildMemberSlugs", () => {
  it("空白の有無によらず氏名で引き、名簿にいない人は含めない", () => {
    expect(
      buildMemberSlugs(
        [{ slug: "yamada-taro", name: "山田 太郎" }],
        ["山田太郎", "佐藤花子"]
      )
    ).toEqual({ 山田太郎: "yamada-taro" });
  });
});

describe("filterMembers", () => {
  const members = [
    member("山田 太郎", {
      nameKana: "やまだ たろう",
      district: "大牟田市",
      party: "A会",
      committees: ["文教委員会（委員長）"],
    }),
    member("佐藤 花子", { district: "筑後市", party: "A会" }),
  ];
  const names = (filter: Partial<Parameters<typeof filterMembers>[1]>) =>
    filterMembers(members, {
      keyword: "",
      district: null,
      party: null,
      ...filter,
    }).map((m) => m.name);

  it("条件がなければ全員を返す", () => {
    expect(names({})).toHaveLength(2);
  });

  it("選挙区と会派の両方に当てはまる人だけを返す", () => {
    expect(names({ party: "A会", district: "筑後市" })).toEqual(["佐藤 花子"]);
    expect(names({ party: "B会" })).toEqual([]);
  });

  it("キーワードは空白を無視して氏名・ふりがな・委員会などを見る", () => {
    expect(names({ keyword: "山田太郎" })).toEqual(["山田 太郎"]);
    expect(names({ keyword: "やまだ　た" })).toEqual(["山田 太郎"]);
    expect(names({ keyword: "文教" })).toEqual(["山田 太郎"]);
    expect(names({ keyword: "該当なし" })).toEqual([]);
  });
});

describe("listByCount", () => {
  it("人数の多い順に並べ、空は除く", () => {
    expect(listByCount(["B", "A", null, "A", "C"])).toEqual(["A", "B", "C"]);
  });
});

describe("countActivities", () => {
  it("質問と委員会の質疑を、空白なしの氏名ごとに数える", () => {
    expect(
      countActivities(
        ["山田太郎", "山田 太郎"],
        [["山田太郎"], ["佐藤花子", "山田太郎"], []]
      )
    ).toEqual({
      山田太郎: { questions: 2, exchanges: 2 },
      佐藤花子: { questions: 0, exchanges: 1 },
    });
  });
});

describe("sortQuestions", () => {
  it("新しい定例会を先にする", () => {
    const question = (id: string, sessionStartDate: string | null) => ({
      id,
      questionType: "general",
      sessionName: null,
      sessionStartDate,
      topicTitles: [],
    });
    expect(
      sortQuestions([
        question("1", null),
        question("2", "2026-02-01"),
        question("3", "2026-06-01"),
      ]).map((q) => q.id)
    ).toEqual(["3", "2", "1"]);
  });
});

describe("groupByMeeting", () => {
  const exchange = (question: string, ...questioners: string[]) => ({
    question,
    answer: null,
    questioners,
  });
  const row = (
    documentId: number,
    meetingDate: string,
    topicOrder: number,
    exchanges: MemberTopicRow["exchanges"]
  ): MemberTopicRow => ({
    documentId,
    meetingDate,
    committeeName: "文教委員会",
    committeeSlug: "bunkyo",
    topicOrder,
    title: `議題${topicOrder}`,
    exchanges,
  });

  it("会議ごとにまとめ、新しい会議・議題の番号順に並べる", () => {
    const meetings = groupByMeeting(
      [
        row(1, "2026-04-01", 2, [exchange("a", "山田太郎")]),
        row(1, "2026-04-01", 1, [exchange("b", "山田太郎")]),
        row(2, "2026-06-01", 1, [
          exchange("c", "佐藤花子"),
          exchange("d", "佐藤花子", "山田太郎"),
        ]),
      ],
      "山田 太郎"
    );
    expect(
      meetings.map((m) => [
        m.documentId,
        m.topics.map((t) => [t.topicOrder, t.exchanges.map((e) => e.question)]),
      ])
    ).toEqual([
      [2, [[1, ["d"]]]],
      [
        1,
        [
          [1, ["b"]],
          [2, ["a"]],
        ],
      ],
    ]);
  });

  it("その議員の質疑がない会議は除く", () => {
    expect(
      groupByMeeting(
        [row(1, "2026-04-01", 1, [exchange("a", "佐藤花子")])],
        "山田 太郎"
      )
    ).toEqual([]);
  });
});
