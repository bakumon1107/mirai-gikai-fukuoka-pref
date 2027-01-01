/** 固定ヘッダーの下端（`top-28` = 112px）。リンク先の `scroll-mt-28` と揃える */
const HEADER_BOTTOM = 112;

/**
 * 要素の先頭が、ヘッダーの下から画面の上半分までに見えているか。
 * 見えていれば、絞り込みのたびに画面を動かさずに済む
 */
export function isHeadingInView(top: number, viewportHeight: number): boolean {
  // 移動直後の端数で「見えていない」と判定しないよう、1px の余裕を持たせる
  return top >= HEADER_BOTTOM - 1 && top <= viewportHeight / 2;
}
