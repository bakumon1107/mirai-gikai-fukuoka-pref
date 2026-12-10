import { describe, expect, it } from "vitest";
import { buildYouTubeTimestampUrl, isSafeHttpUrl } from "./build-youtube-url";

describe("buildYouTubeTimestampUrl", () => {
  it("timestampSeconds が正の数なら t=Xs パラメータを付与する", () => {
    expect(
      buildYouTubeTimestampUrl(
        "https://www.youtube.com/watch?v=h9Fxq4HaaPY",
        1945
      )
    ).toBe("https://www.youtube.com/watch?v=h9Fxq4HaaPY&t=1945s");
  });

  it("既存の t パラメータを上書きする", () => {
    expect(
      buildYouTubeTimestampUrl(
        "https://www.youtube.com/watch?v=h9Fxq4HaaPY&t=10s",
        120
      )
    ).toBe("https://www.youtube.com/watch?v=h9Fxq4HaaPY&t=120s");
  });

  it("youtu.be の短縮 URL にも対応する", () => {
    expect(buildYouTubeTimestampUrl("https://youtu.be/h9Fxq4HaaPY", 90)).toBe(
      "https://youtu.be/h9Fxq4HaaPY?t=90s"
    );
  });

  it("timestampSeconds が未指定・0・負数のときは t を付与しない", () => {
    const base = "https://www.youtube.com/watch?v=h9Fxq4HaaPY";
    expect(buildYouTubeTimestampUrl(base)).toBe(base);
    expect(buildYouTubeTimestampUrl(base, 0)).toBe(base);
    expect(buildYouTubeTimestampUrl(base, -5)).toBe(base);
  });

  it("小数の timestampSeconds は切り捨てる", () => {
    expect(
      buildYouTubeTimestampUrl("https://www.youtube.com/watch?v=abc", 12.9)
    ).toBe("https://www.youtube.com/watch?v=abc&t=12s");
  });

  it("javascript: などの危険なスキームや不正 URL は空文字を返す", () => {
    expect(buildYouTubeTimestampUrl("javascript:alert(1)", 10)).toBe("");
    expect(buildYouTubeTimestampUrl("not-a-url", 10)).toBe("");
  });
});

describe("isSafeHttpUrl", () => {
  it("https と http のみを許可する", () => {
    expect(isSafeHttpUrl("https://example.com/news")).toBe(true);
    expect(isSafeHttpUrl("http://example.com/news")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html,<h1>x</h1>")).toBe(false);
    expect(isSafeHttpUrl("/relative/path")).toBe(false);
  });
});
