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
