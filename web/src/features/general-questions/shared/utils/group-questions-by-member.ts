import type { GeneralQuestion } from "../types";

export type QuestionsView = "topics" | "members";

export type MemberQuestions = {
  name: string;
  questions: GeneralQuestion[];
};

export type PartyGroup = {
  party: string;
  members: MemberQuestions[];
};

const NO_PARTY_LABEL = "会派の記載なし";

/** 議事録での会派名の表記ゆれ */
const PARTY_ALIASES: Record<string, string> = {
  民主県政県議団: "民主県政クラブ県議団",
};

/** URLの `view` を表示の種類に直す。知らない値はテーマ別にする */
export function parseQuestionsView(
  value: string | string[] | undefined
): QuestionsView {
  return value === "members" ? "members" : "topics";
}

/**
 * 質問を会派 → 議員の順にまとめる。
 *
 * - 会派は人数の多い順（同数なら登場順）、議員は登場順
 * - 1つの定例会で複数回質問した議員は1人にまとめる
 */
export function groupQuestionsByMember(
  questions: GeneralQuestion[]
): PartyGroup[] {
  const parties = new Map<string, Map<string, GeneralQuestion[]>>();

  for (const question of questions) {
    const rawParty = question.questioner_party?.trim() || NO_PARTY_LABEL;
    const party = PARTY_ALIASES[rawParty] ?? rawParty;
    const members = parties.get(party) ?? new Map<string, GeneralQuestion[]>();
    const own = members.get(question.questioner_name) ?? [];
    own.push(question);
    members.set(question.questioner_name, own);
    parties.set(party, members);
  }

  return [...parties]
    .map(([party, members]) => ({
      party,
      members: [...members].map(([name, own]) => ({ name, questions: own })),
    }))
    .sort((a, b) => b.members.length - a.members.length);
}
