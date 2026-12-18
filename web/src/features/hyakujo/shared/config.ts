import type {
  HyakujoOverviewConfig,
  HyakujoRssFeedConfig,
  HyakujoSourceLink,
  HyakujoTopic,
} from "./types";

/**
 * 百条委員会特設コーナーの表示フラグ。
 * 特設終了後に false へ切り替えるだけでトップバナー・ナビ・/hyakujo ルートをまとめて非表示にできる。
 */
export const ENABLE_HYAKUJO_SPECIAL = true;

export const HYAKUJO_TOPICS: readonly HyakujoTopic[] = [
  "金銭授受疑惑",
  "海外視察・公文書改ざん",
  "委員会運営",
] as const;

export const HYAKUJO_OVERVIEW: HyakujoOverviewConfig = {
  lastUpdated: "2026年12月18日 22:00",
  latestBadgeNote:
    "12/18 第8回・海外活動に関する証人尋問（6名）と1月の証人・知事出頭要請の決定を反映",
  theme1Description:
    "福岡県議会の正副議長など役職選任をめぐり、高額な金銭授受やゴルフ会・料亭会食の費用負担が「慣例」として求められていたのではないかという疑惑を調査しています。",
  theme2Description:
    "県議の海外活動に係る視察の目的・費用や、関連する公文書の偽造・改ざん問題の経緯と責任の所在を調査しています。",
  currentProgress:
    "第6回（12/10）で金銭授受疑惑の証人尋問（4名）、第8回（12/18）で海外活動に関する証人尋問（6名）を実施しました。第8回では、年明けの1月8日（5名）・15日（4名）の証人と、1月29日に服部誠太郎知事の出頭を求めることを決定。次回第9回は12月21日に蔵内勇夫前議長ら5名の証人尋問（金銭授受）が予定されています。",
};

export const HYAKUJO_RSS_FEEDS: readonly HyakujoRssFeedConfig[] = [
  {
    id: "google-news-hyakujo",
    url: "https://news.google.com/rss/search?q=%E7%A6%8F%E5%B2%A1%E7%9C%8C%E8%AD%B0%E4%BC%9A+%E7%99%BE%E6%9D%A1%E5%A7%94%E5%93%A1%E4%BC%9A&hl=ja&gl=JP&ceid=JP:ja",
    defaultMedia: "報道各社",
    defaultMediaKey: "other",
    detectMediaFromSource: true,
    requireKeywordFilter: true,
  },
  {
    id: "nishinippon",
    url: "https://www.nishinippon.co.jp/feed/",
    defaultMedia: "西日本新聞",
    defaultMediaKey: "nishinippon",
    requireKeywordFilter: true,
  },
  {
    id: "nhk-main",
    url: "https://www.nhk.or.jp/rss/news/cat0.xml",
    defaultMedia: "NHK",
    defaultMediaKey: "nhk",
    requireKeywordFilter: true,
  },
  {
    id: "nhk-society",
    url: "https://www.nhk.or.jp/rss/news/cat1.xml",
    defaultMedia: "NHK",
    defaultMediaKey: "nhk",
    requireKeywordFilter: true,
  },
];

export const HYAKUJO_SOURCE_LINKS: readonly HyakujoSourceLink[] = [
  {
    label: "RKB毎日放送NEWS（YouTube）",
    description: "第6回百条委員会・証人尋問 フル配信アーカイブ（基準ソース）",
    url: "https://www.youtube.com/watch?v=h9Fxq4HaaPY",
  },
  {
    label: "福岡TNC ニュース（YouTube）",
    description: "第6回百条委員会・証人尋問 配信アーカイブ（参考ソース）",
    url: "https://www.youtube.com/watch?v=7SvyFW_QvEw",
  },
  {
    label: "福岡テレQニュース（YouTube）",
    description:
      "第1回〜第4回・12/7緊急調査会・第7回（12/16）・第8回（12/18）ノーカット配信アーカイブおよび関連ニュース",
    url: "https://www.youtube.com/@tvqnews_fukuoka",
  },
  {
    label: "福岡・佐賀 KBC NEWS（YouTube）",
    description:
      "第5回（12/9）報道・解説動画、第6回・第8回の証人尋問LIVEアーカイブおよび関連ニュース",
    url: "https://www.youtube.com/@KBCnewsCH",
  },
  {
    label: "福岡県議会 公式サイト",
    description: "公式会議録・委員会日程・調査特別委員会のお知らせ",
    url: "https://www.gikai.pref.fukuoka.lg.jp/",
  },
];
