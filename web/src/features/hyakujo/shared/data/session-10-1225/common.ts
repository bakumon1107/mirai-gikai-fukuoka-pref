export const FBS_VIDEO_URL = "https://www.youtube.com/watch?v=_IVeOr0RVhI";
export const FBS_VIDEO_SOURCE =
  "FBS福岡放送ニュース YouTube配信（LIVEアーカイブ）";

export const VIDEO = {
  videoSource: FBS_VIDEO_SOURCE,
  videoUrl: FBS_VIDEO_URL,
} as const;

/** 質問者（委員）の表示名と会派 */
export const HORI = {
  questioner: "堀大助 委員長",
  faction: "新政会福岡県議団",
} as const;
export const KANZAKI = {
  questioner: "神崎聡 副委員長",
  faction: "同志・挑戦・創造の会",
} as const;
export const INOUE_M = {
  questioner: "井上正文 委員",
  faction: "自由民主党福岡県議団",
} as const;
export const RYU = {
  questioner: "笠和彦 委員",
  faction: "自由民主党福岡県議団",
} as const;
export const IKI = {
  questioner: "壹岐和郎 委員",
  faction: "公明党福岡県議団",
} as const;
export const SHIONYU = {
  questioner: "塩生好紀 委員",
  faction: "日本維新の会福岡",
} as const;
export const TOMIYASU = {
  questioner: "冨安正直 委員",
  faction: "至誠会",
} as const;
export const FUKUCHI = {
  questioner: "福地幸子 委員",
  faction: "桜和会",
} as const;
export const GOTO = {
  questioner: "後藤香織 委員",
  faction: "ふくおか政策の会",
} as const;
export const ARAI = {
  questioner: "新井富美子 委員",
  faction: "県民の声ふくおか",
} as const;
export const OTA = {
  questioner: "大田京子 委員",
  faction: "国民民主党県議団",
} as const;
export const KURIHARA_Y = {
  questioner: "栗原悠次 委員",
  faction: "緑友会",
} as const;
export const USHIJIMA = {
  questioner: "牛島慶二郎 委員",
  faction: "新風会",
} as const;
export const KAMEZAKI = {
  questioner: "亀崎大介 委員",
  faction: "県政PLUS県議団",
} as const;
export const TONARI = {
  questioner: "戸成祥平 委員",
  faction: "豊築会",
} as const;
/** 指名の音声が確認できず、発言の流れから推定した質問者 */
export const HORI_PRESUMED = {
  questioner: "堀大助 委員長（推定）",
  faction: HORI.faction,
} as const;
export const KANZAKI_PRESUMED = {
  questioner: "神崎聡 副委員長（推定）",
  faction: KANZAKI.faction,
} as const;
export const FUKUCHI_PRESUMED = {
  questioner: "福地幸子 委員（推定）",
  faction: FUKUCHI.faction,
} as const;
export const UNKNOWN_MEMBER = {
  questioner: "委員（氏名不明）",
  faction: "百条委員会委員",
} as const;
