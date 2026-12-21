import { describe, expect, it } from "vitest";
import { parseTimestamp } from "../utils/build-exchanges";
import { isSafeHttpUrl } from "../utils/build-youtube-url";
import { getInitialHyakujoSessionId, HYAKUJO_SESSIONS } from "./sessions";

function parseTimestampToSeconds(timestamp: string): number {
  const parts = timestamp.split(":").map(Number);
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  return Number.NaN;
}

describe("HYAKUJO_SESSIONS 整合性チェック", () => {
  it("isLatest: true がちょうど1件のみ設定されている", () => {
    const latestSessions = HYAKUJO_SESSIONS.filter((s) => s.isLatest);
    expect(latestSessions).toHaveLength(1);
    expect(getInitialHyakujoSessionId(HYAKUJO_SESSIONS)).toBe(
      latestSessions[0]?.id
    );
  });

  it("session.id と exchange.id が全開催回を通じて一意である", () => {
    const sessionIds = new Set<string>();
    const exchangeIds = new Set<string>();

    for (const session of HYAKUJO_SESSIONS) {
      expect(sessionIds.has(session.id)).toBe(false);
      sessionIds.add(session.id);

      for (const exchange of session.exchanges) {
        expect(exchangeIds.has(exchange.id)).toBe(false);
        exchangeIds.add(exchange.id);
      }
    }
  });

  it("各開催回内で timestamp と timestampSeconds が一致し、昇順に並んでいる", () => {
    for (const session of HYAKUJO_SESSIONS) {
      let prevSeconds = -1;
      for (const exchange of session.exchanges) {
        const expectedSeconds = parseTimestampToSeconds(exchange.timestamp);
        expect(Number.isNaN(expectedSeconds)).toBe(false);
        expect(exchange.timestampSeconds).toBe(expectedSeconds);
        expect(expectedSeconds).toBeGreaterThanOrEqual(prevSeconds);
        prevSeconds = expectedSeconds;
      }
    }
  });

  it("各開催回の witnesses と exchanges[*].witness に過不足がない", () => {
    for (const session of HYAKUJO_SESSIONS) {
      const exchangeWitnesses = new Set(
        session.exchanges.map((exchange) => exchange.witness)
      );
      const declaredWitnesses = new Set(session.witnesses);

      // 0件となる未使用フィルター項目がないこと
      for (const witness of declaredWitnesses) {
        expect(exchangeWitnesses.has(witness)).toBe(true);
      }
      // やり取り側に存在する witness がすべてフィルターへ登録されていること
      for (const witness of exchangeWitnesses) {
        expect(declaredWitnesses.has(witness)).toBe(true);
      }
    }
  });

  it("interviews の id が一意で、発言者がその回の証人に含まれる", () => {
    const interviewIds = new Set<string>();

    for (const session of HYAKUJO_SESSIONS) {
      for (const interview of session.interviews ?? []) {
        expect(interviewIds.has(interview.id)).toBe(false);
        interviewIds.add(interview.id);
        expect(session.witnesses).toContain(interview.speaker);
      }
    }
    expect(interviewIds.size).toBeGreaterThan(0);
  });

  it("interviews の動画URLが安全で、要点の時刻が動画の長さに収まっている", () => {
    for (const session of HYAKUJO_SESSIONS) {
      for (const interview of session.interviews ?? []) {
        expect(isSafeHttpUrl(interview.videoUrl)).toBe(true);
        expect(interview.points.length).toBeGreaterThan(0);

        const duration = /^(?:(\d+)時間)?(\d+)分(\d+)秒$/.exec(
          interview.duration
        );
        expect(duration).not.toBeNull();
        const durationSeconds =
          Number(duration?.[1] ?? 0) * 3600 +
          Number(duration?.[2]) * 60 +
          Number(duration?.[3]);

        for (const point of interview.points) {
          expect(parseTimestamp(point.at)).toBeLessThan(durationSeconds);
        }
        // 表示の key に使うため、同じ取材の中で時刻が重複しないこと
        expect(new Set(interview.points.map((p) => p.at)).size).toBe(
          interview.points.length
        );
      }
    }
  });

  it("interviews の要点は、尋問では出ていない話題が先に並んでいる", () => {
    for (const session of HYAKUJO_SESSIONS) {
      for (const interview of session.interviews ?? []) {
        const isNew = interview.points.map((p) => p.tag === "new");
        const newCount = isNew.filter(Boolean).length;
        expect(isNew.slice(0, newCount).every(Boolean)).toBe(true);
      }
    }
  });
});
