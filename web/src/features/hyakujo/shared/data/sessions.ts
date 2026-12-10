import type { HyakujoSession } from "../types";
import { SESSION_06_1210 } from "./session-06-1210";

/**
 * 百条委員会の全開催回データ（開催回番号の昇順）。
 * 新しい開催回を追加する際は `session-XX-MMDD.ts` を追加し、この配列に登録する。
 */
export const HYAKUJO_SESSIONS: readonly HyakujoSession[] = [
  SESSION_06_1210,
].sort((a, b) => a.sessionNumber - b.sessionNumber);

/**
 * 初期選択する開催回 ID を返す（`isLatest: true` を優先、無ければ末尾の最新回）。
 */
export function getInitialHyakujoSessionId(
  sessions: readonly HyakujoSession[]
): string {
  const flaggedLatest = sessions.find((s) => s.isLatest);
  if (flaggedLatest) return flaggedLatest.id;
  return sessions[sessions.length - 1]?.id ?? "";
}
