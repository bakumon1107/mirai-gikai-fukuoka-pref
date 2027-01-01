import { describe, expect, it } from "vitest";
import { isHeadingInView } from "./is-heading-in-view";

describe("isHeadingInView", () => {
  it("ヘッダーのすぐ下から画面の半分までなら見えている", () => {
    expect(isHeadingInView(112, 900)).toBe(true);
    expect(isHeadingInView(111.4, 900)).toBe(true);
    expect(isHeadingInView(450, 900)).toBe(true);
  });

  it("画面の下半分より下は見えていない扱いにする", () => {
    expect(isHeadingInView(451, 900)).toBe(false);
    expect(isHeadingInView(3000, 900)).toBe(false);
  });

  it("ヘッダーに隠れている・通り過ぎた場合は見えていない", () => {
    expect(isHeadingInView(50, 900)).toBe(false);
    expect(isHeadingInView(-2000, 900)).toBe(false);
  });
});
