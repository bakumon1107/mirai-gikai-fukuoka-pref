import type { HyakujoSession } from "../types";
import { SESSION_01_1110 } from "./session-01-1110";
import { SESSION_02_1117 } from "./session-02-1117";
import { SESSION_03_1127 } from "./session-03-1127";
import { SESSION_04_1204 } from "./session-04-1204";
import { SESSION_04B_1207 } from "./session-04b-1207";
import { SESSION_05_1209 } from "./session-05-1209";
import { SESSION_06_1210 } from "./session-06-1210";
import { SESSION_07_1216 } from "./session-07-1216";
import { SESSION_08_1218 } from "./session-08-1218";
import { SESSION_09_1221 } from "./session-09-1221";
import { SESSION_10_1225 } from "./session-10-1225";

/**
 * 百条委員会の全開催回データ（開催回番号の昇順）。
 * 新しい開催回を追加する際は `session-XX-MMDD.ts` を追加し、この配列に登録する。
 */
export const HYAKUJO_SESSIONS: readonly HyakujoSession[] = [
  SESSION_01_1110,
  SESSION_02_1117,
  SESSION_03_1127,
  SESSION_04_1204,
  SESSION_04B_1207,
  SESSION_05_1209,
  SESSION_06_1210,
  SESSION_07_1216,
  SESSION_08_1218,
  SESSION_09_1221,
  SESSION_10_1225,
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
