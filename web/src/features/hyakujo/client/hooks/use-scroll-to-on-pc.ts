"use client";

import { type RefObject, useCallback } from "react";
import { isHeadingInView } from "../utils/is-heading-in-view";

/** `globals.css` の pc ブレークポイント */
const PC_QUERY = "(min-width: 1000px)";

/**
 * 左の列で操作した結果が画面の外にあるとき、その先頭まで移動する関数を返す。
 * スマホ幅では操作欄のすぐ下に結果が出るため動かさない
 */
export function useScrollToOnPc(ref: RefObject<HTMLElement | null>) {
  return useCallback(() => {
    if (!window.matchMedia(PC_QUERY).matches) return;
    // 絞り込みで一覧の高さが変わってから位置を測る
    requestAnimationFrame(() => {
      const element = ref.current;
      if (!element) return;
      const { top } = element.getBoundingClientRect();
      if (!isHeadingInView(top, window.innerHeight)) {
        element.scrollIntoView({ block: "start" });
      }
    });
  }, [ref]);
}
