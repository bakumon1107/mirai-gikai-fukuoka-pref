import type { HyakujoExchange, HyakujoTopic } from "../types";

/** 質問と答弁を必ず1対1で書くための下書き形式 */
export interface HyakujoExchangeDraft {
  id: string;
  /** 出典動画の開始位置（`HH:MM:SS`） */
  at: string;
  /** 省略時は defaults.topic */
  topic?: HyakujoTopic;
  questioner: HyakujoExchange["question"]["speaker"];
  faction: string;
  headline: string;
  summary: string;
  /** [質問, 答弁] の組 */
  qa: readonly (readonly [question: string, answer: string])[];
  note?: string;
  raw: string;
}

export interface HyakujoExchangeDefaults {
  topic: HyakujoTopic;
  witness: string;
  answerer: string;
  answererRole: string;
  videoSource: string;
  videoUrl: string;
}

/**
 * `HH:MM:SS` を秒数に変換する。形式が正しくない場合は例外を投げる。
 */
export function parseTimestamp(timestamp: string): number {
  const match = /^(\d{2}):([0-5]\d):([0-5]\d)$/.exec(timestamp);
  if (!match) {
    throw new Error(`Invalid timestamp: ${timestamp}`);
  }
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

/**
 * 証人ごとの共通情報と下書きから、やり取りカードのデータを組み立てる。
 */
export function buildExchanges(
  defaults: HyakujoExchangeDefaults,
  drafts: readonly HyakujoExchangeDraft[]
): HyakujoExchange[] {
  return drafts.map((draft) => ({
    id: draft.id,
    topic: draft.topic ?? defaults.topic,
    witness: defaults.witness,
    timestamp: draft.at,
    timestampSeconds: parseTimestamp(draft.at),
    videoSource: defaults.videoSource,
    videoUrl: defaults.videoUrl,
    headline: draft.headline,
    oneLineSummary: draft.summary,
    question: {
      speaker: draft.questioner,
      faction: draft.faction,
      points: draft.qa.map(([question]) => question),
    },
    answer: {
      speaker: defaults.answerer,
      role: defaults.answererRole,
      points: draft.qa.map(([, answer]) => answer),
    },
    note: draft.note,
    rawTranscript: draft.raw,
  }));
}
