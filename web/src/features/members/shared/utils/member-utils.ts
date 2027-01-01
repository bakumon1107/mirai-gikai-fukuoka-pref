import type {
  Member,
  MemberActivityCount,
  MemberMeeting,
  MemberQuestion,
} from "../types";

/** 氏名の突き合わせ用に、空白を除く（議事録は「井上寛」、名簿は「井上 寛」） */
export function normalizeMemberName(name: string): string {
  return name.replace(/\s+/g, "");
}

/** 氏名から議員ページのスラッグを引く表を作る。名簿にいない氏名は含めない */
export function buildMemberSlugs(
  members: Pick<Member, "slug" | "name">[],
  names: string[]
): Record<string, string> {
  const slugByName = new Map(
    members.map((m) => [normalizeMemberName(m.name), m.slug])
  );
  const slugs: Record<string, string> = {};
  for (const name of names) {
    const slug = slugByName.get(normalizeMemberName(name));
    if (slug) slugs[name] = slug;
  }
  return slugs;
}

export type MemberFilter = {
  keyword: string;
  district: string | null;
  party: string | null;
};

/** 議員一覧の絞り込み。キーワードは氏名・ふりがな・選挙区・会派・委員会を見る */
export function filterMembers<T extends Member>(
  members: T[],
  { keyword, district, party }: MemberFilter
): T[] {
  const needle = normalizeMemberName(keyword);
  return members.filter((member) => {
    if (district && member.district !== district) return false;
    if (party && member.party !== party) return false;
    if (!needle) return true;
    return [
      member.name,
      member.nameKana,
      member.district ?? "",
      member.party ?? "",
      ...member.committees,
    ].some((text) => normalizeMemberName(text).includes(needle));
  });
}

/** 人数の多い順に値を並べる（同数なら登場順） */
export function listByCount(values: (string | null)[]): string[] {
  const counts = new Map<string, number>();
  for (const value of values) {
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([value]) => value);
}

/** 氏名（空白なし）ごとに、質問の回数と委員会の質疑の件数を数える */
export function countActivities(
  questionerNames: string[],
  exchangeQuestioners: string[][]
): Record<string, MemberActivityCount> {
  const counts: Record<string, MemberActivityCount> = {};
  const of = (name: string) => {
    const key = normalizeMemberName(name);
    counts[key] ??= { questions: 0, exchanges: 0 };
    return counts[key];
  };
  for (const name of questionerNames) of(name).questions++;
  for (const names of exchangeQuestioners) {
    for (const name of names) of(name).exchanges++;
  }
  return counts;
}

/** 新しい定例会の質問を先にする */
export function sortQuestions(questions: MemberQuestion[]): MemberQuestion[] {
  return [...questions].sort((a, b) =>
    (b.sessionStartDate ?? "").localeCompare(a.sessionStartDate ?? "")
  );
}

export type MemberTopicRow = Omit<MemberMeeting, "topics"> &
  MemberMeeting["topics"][number];

/** 議題ごとの行を会議にまとめ、新しい会議を先にする。その議員の質疑だけを残す */
export function groupByMeeting(
  rows: MemberTopicRow[],
  name: string
): MemberMeeting[] {
  const target = normalizeMemberName(name);
  const meetings = new Map<number, MemberMeeting>();
  for (const { topicOrder, title, exchanges, ...meeting } of rows) {
    const own = exchanges.filter((e) =>
      e.questioners.some((q) => normalizeMemberName(q) === target)
    );
    if (own.length === 0) continue;
    const entry = meetings.get(meeting.documentId) ?? {
      ...meeting,
      topics: [],
    };
    entry.topics.push({ topicOrder, title, exchanges: own });
    meetings.set(meeting.documentId, entry);
  }
  return [...meetings.values()]
    .map((m) => ({
      ...m,
      topics: [...m.topics].sort((a, b) => a.topicOrder - b.topicOrder),
    }))
    .sort((a, b) => b.meetingDate.localeCompare(a.meetingDate));
}
