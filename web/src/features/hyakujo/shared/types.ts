export type HyakujoTopic =
  | "金銭授受疑惑"
  | "海外視察・公文書改ざん"
  | "委員会運営";

export interface HyakujoStanceItem {
  name: string;
  stance: string;
}

export interface HyakujoSessionRecap {
  confirmed: string[];
  conflicts: string[];
  unresolved: string[];
  stanceSummary?: HyakujoStanceItem[];
}

export interface HyakujoExchange {
  id: string;
  topic: HyakujoTopic;
  witness: string;
  timestamp: string;
  timestampSeconds?: number;
  videoSource: string;
  videoUrl: string;
  headline: string;
  oneLineSummary: string;
  question: {
    speaker: string;
    faction: string;
    points: string[];
  };
  answer: {
    speaker: string;
    role: string;
    points: string[];
  };
  note?: string | null;
  rawTranscript: string;
}

/**
 * new: 委員会の尋問では出ていない話題
 * conflict: ほかの証人の証言や、本人の過去の説明と食い違う内容
 */
export type HyakujoInterviewPointTag = "new" | "conflict";

export interface HyakujoInterviewPoint {
  /** 出典動画の開始位置（`HH:MM:SS`） */
  at: string;
  text: string;
  tag?: HyakujoInterviewPointTag;
}

/** 尋問後の取材・会見（委員会の外での発言。宣誓証言ではない） */
export interface HyakujoInterview {
  id: string;
  /** `witnesses` と同じ表記（例: 「井上順吾 県議」） */
  speaker: string;
  /** 役職経験など、speaker に含まれない肩書だけを書く */
  role?: string;
  headline: string;
  videoSource: string;
  videoUrl: string;
  /** 動画全体の長さ */
  duration: string;
  /** 重要な順。尋問では出ていない話題（tag: "new"）を先に並べる */
  points: readonly HyakujoInterviewPoint[];
  note?: string;
}

export interface HyakujoSession {
  id: string;
  sessionNumber: number;
  label: string;
  shortTitle: string;
  date: string;
  isLatest?: boolean;
  title: string;
  summary: string;
  recap: HyakujoSessionRecap;
  videoSource: string;
  youtubeUrl: string;
  duration: string;
  /** 精度向上のために照合・検証した複数ソースの一覧 */
  verificationSources?: string[];
  witnesses: string[];
  exchanges: HyakujoExchange[];
  /** 尋問後の取材・会見。ある回のみ設定する */
  interviews?: readonly HyakujoInterview[];
}

export interface HyakujoOverviewConfig {
  lastUpdated: string;
  latestBadgeNote: string;
  theme1Description: string;
  theme2Description: string;
  currentProgress: string;
}

export type HyakujoMediaKey =
  | "nishinippon"
  | "nhk"
  | "tnc"
  | "rkb"
  | "kbc"
  | "tvq"
  | "other";

export interface HyakujoRssItem {
  id: string;
  media: string;
  mediaKey: HyakujoMediaKey;
  publishedAt: string;
  dateLabel: string;
  title: string;
  url: string;
}

export interface HyakujoRssFeedConfig {
  id: string;
  url: string;
  defaultMedia: string;
  defaultMediaKey: HyakujoMediaKey;
  /** true のとき各アイテムの <source> から媒体名を判定する（Google ニュース用） */
  detectMediaFromSource?: boolean;
  /** true のときキーワード一致フィルタを適用する */
  requireKeywordFilter?: boolean;
}

export interface HyakujoSourceLink {
  label: string;
  description: string;
  url: string;
}
