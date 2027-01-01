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
  新政会: "新政会福岡県議団",
  民主県政県議団: "民主県政クラブ県議団",
};

function normalizeParty(party: string | null): string | null {
  const trimmed = party?.trim();
  if (!trimmed) return null;
  return PARTY_ALIASES[trimmed] ?? trimmed;
}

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
 * - 会派の記載がない質問は、同じ議員の別の質問に会派があればそれを使う
 */
export function groupQuestionsByMember(
  questions: GeneralQuestion[]
): PartyGroup[] {
  const knownParties = new Map<string, string>();
  for (const question of questions) {
    const party = normalizeParty(question.questioner_party);
    if (party && !knownParties.has(question.questioner_name)) {
      knownParties.set(question.questioner_name, party);
    }
  }

  const parties = new Map<string, Map<string, GeneralQuestion[]>>();

  for (const question of questions) {
    const party =
      normalizeParty(question.questioner_party) ??
      knownParties.get(question.questioner_name) ??
      NO_PARTY_LABEL;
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
