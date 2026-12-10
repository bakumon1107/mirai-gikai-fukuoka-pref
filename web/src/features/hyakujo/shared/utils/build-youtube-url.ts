/**
 * YouTube URL に安全にタイムスタンプパラメータ (`t=${seconds}s`) を付与する。
 * http/https 以外のスキームは拒否して空文字を返す。
 */
export function buildYouTubeTimestampUrl(
  videoUrl: string,
  timestampSeconds?: number
): string {
  try {
    const parsed = new URL(videoUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "";
    }

    if (
      typeof timestampSeconds === "number" &&
      Number.isFinite(timestampSeconds) &&
      timestampSeconds > 0
    ) {
      parsed.searchParams.set("t", `${Math.floor(timestampSeconds)}s`);
    }

    return parsed.toString();
  } catch {
    return "";
  }
}

/**
 * 外部リンクとして安全な http/https URL かを検証する。
 */
export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
