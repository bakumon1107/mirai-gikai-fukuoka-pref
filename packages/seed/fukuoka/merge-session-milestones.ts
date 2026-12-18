import type { SessionMilestones } from "./parse-session-schedule";

/**
 * 既存の節目に、新しく取れた節目を重ねる。
 *
 * **取れなかった項目で既存値を消さない。** 閉会日を
 * `session.endDate ?? existing.end_date` で守っているのと同じ考え方を、
 * 節目の**項目ごと**に適用する。
 *
 * オブジェクト単位で見るだけでは足りない理由:
 *
 * - 日程ページは取れたが中身が全部 null という結果がありうる
 *   （表の構造が変わった・議事日程がまだ空、など）。
 *   これを「取れた」と扱うと、一度入った正しい節目を全部消す。
 * - 一部の項目だけ取れないこともある（会期途中で常任委員会の
 *   日程が未掲載など）。その項目だけ消えるのも避けたい。
 *
 * 既存・新規ともに何も無ければ null を返す。
 */
export function mergeSessionMilestones(
  existing: SessionMilestones | null,
  scraped: SessionMilestones | null
): SessionMilestones | null {
  if (!existing && !scraped) return null;

  const merged: SessionMilestones = {
    representativeQuestions:
      scraped?.representativeQuestions ??
      existing?.representativeQuestions ??
      null,
    generalQuestions:
      scraped?.generalQuestions ?? existing?.generalQuestions ?? null,
    standingCommittees:
      scraped?.standingCommittees ?? existing?.standingCommittees ?? null,
    billVote: scraped?.billVote ?? existing?.billVote ?? null,
  };

  return hasAnyMilestone(merged) ? merged : null;
}

/**
 * 2つの節目が同じ内容か。
 *
 * **キーの並び順に依存させない。** DBの jsonb はキーを並べ替えて返す
 * （`billVote` が先頭、範囲は `to` → `from` の順）。`JSON.stringify` で
 * 比べると、値が同じでも「変わった」と判定し、毎回同じ値で上書きしてしまう。
 */
export function isSameMilestones(
  a: SessionMilestones | null,
  b: SessionMilestones | null
): boolean {
  if (a === null || b === null) return a === b;

  return (
    isSameRange(a.representativeQuestions, b.representativeQuestions) &&
    isSameRange(a.generalQuestions, b.generalQuestions) &&
    isSameRange(a.standingCommittees, b.standingCommittees) &&
    (a.billVote ?? null) === (b.billVote ?? null)
  );
}

type MilestoneRange = SessionMilestones["representativeQuestions"];

function isSameRange(
  a: MilestoneRange | undefined,
  b: MilestoneRange | undefined
): boolean {
  const left = a ?? null;
  const right = b ?? null;
  if (left === null || right === null) return left === right;
  return left.from === right.from && left.to === right.to;
}

/** 1項目でも値があるか */
export function hasAnyMilestone(milestones: SessionMilestones): boolean {
  return (
    milestones.representativeQuestions !== null ||
    milestones.generalQuestions !== null ||
    milestones.standingCommittees !== null ||
    milestones.billVote !== null
  );
}
