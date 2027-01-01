import { describe, expect, it } from "vitest";
import type { GeneralQuestion } from "../types";
import {
  groupQuestionsByMember,
  parseQuestionsView,
} from "./group-questions-by-member";

function question(
  id: string,
  name: string,
  party: string | null
): GeneralQuestion {
  return {
    id,
    council_session_id: "session",
    question_type: "general",
    questioner_name: name,
    questioner_party: party,
    questioner_number: null,
    session_day: 10,
    question_order: 1,
    summary: null,
    topics: [],
    raw_text: null,
    answer_raw_text: null,
    source_url: null,
    publish_status: "published",
    created_at: "",
    updated_at: "",
  };
}

describe("groupQuestionsByMember", () => {
  it("会派を人数の多い順に並べ、議員は登場順にする", () => {
    const groups = groupQuestionsByMember([
      question("1", "山田", "A会"),
      question("2", "鈴木", "B会"),
      question("3", "佐藤", "B会"),
    ]);
    expect(groups.map((g) => g.party)).toEqual(["B会", "A会"]);
    expect(groups[0].members.map((m) => m.name)).toEqual(["鈴木", "佐藤"]);
  });

  it("同じ議員の複数の質問を1人にまとめる", () => {
    const groups = groupQuestionsByMember([
      question("1", "山田", "A会"),
      question("2", "山田", "A会"),
    ]);
    expect(groups[0].members).toHaveLength(1);
    expect(groups[0].members[0].questions.map((q) => q.id)).toEqual(["1", "2"]);
  });

  it.each([
    ["民主県政クラブ県議団", "民主県政県議団"],
    ["新政会福岡県議団", "新政会"],
  ])("会派名の表記ゆれを同じ会派にまとめる（%s）", (formal, alias) => {
    const groups = groupQuestionsByMember([
      question("1", "山田", formal),
      question("2", "鈴木", alias),
    ]);
    expect(groups).toHaveLength(1);
    expect(groups[0].party).toBe(formal);
  });

  it("会派の記載が片方だけない議員も、1人にまとめる", () => {
    const groups = groupQuestionsByMember([
      question("1", "山田", null),
      question("2", "山田", "A会"),
    ]);
    expect(groups.map((g) => g.party)).toEqual(["A会"]);
    expect(groups[0].members).toHaveLength(1);
    expect(groups[0].members[0].questions.map((q) => q.id)).toEqual(["1", "2"]);
  });

  it("会派がない質問も落とさない", () => {
    const groups = groupQuestionsByMember([
      question("1", "山田", null),
      question("2", "鈴木", ""),
    ]);
    expect(groups).toHaveLength(1);
    expect(groups[0].party).toBe("会派の記載なし");
    expect(groups[0].members).toHaveLength(2);
  });

  it("質問がなければ空を返す", () => {
    expect(groupQuestionsByMember([])).toEqual([]);
  });
});

describe("parseQuestionsView", () => {
  it("members だけを議員別とみなす", () => {
    expect(parseQuestionsView("members")).toBe("members");
    expect(parseQuestionsView("topics")).toBe("topics");
    expect(parseQuestionsView("unknown")).toBe("topics");
    expect(parseQuestionsView(["members"])).toBe("topics");
    expect(parseQuestionsView(undefined)).toBe("topics");
  });
});
