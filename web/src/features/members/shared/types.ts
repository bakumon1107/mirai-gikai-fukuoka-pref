import type { CommitteeExchange } from "@/features/committee-minutes/shared/types";

/** 議員のプロフィール（県議会の公式サイトに載っている内容） */
export type Member = {
  slug: string;
  /** 「井上 寛」のように姓と名の間に空白が入る */
  name: string;
  nameKana: string;
  district: string | null;
  party: string | null;
  termCount: number | null;
  /** 「議会運営委員会（副委員長）」のように役職がつくことがある */
  committees: string[];
  officialUrl: string;
};

/** 議員の活動の数（一覧用） */
export type MemberActivityCount = {
  /** 本会議での代表質問・一般質問の回数 */
  questions: number;
  /** 委員会での主な質疑の件数 */
  exchanges: number;
};

/** 本会議での質問1回分 */
export type MemberQuestion = {
  id: string;
  questionType: string | null;
  sessionName: string | null;
  sessionStartDate: string | null;
  topicTitles: string[];
};

/** 委員会の会議1回分で、その議員が行った質疑 */
export type MemberMeeting = {
  documentId: number;
  committeeName: string;
  committeeSlug: string;
  meetingDate: string;
  topics: {
    topicOrder: number;
    title: string;
    exchanges: CommitteeExchange[];
  }[];
};
