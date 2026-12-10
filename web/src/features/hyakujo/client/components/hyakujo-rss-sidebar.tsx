"use client";

import { ExternalLink, Newspaper, RefreshCw, Tv } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HYAKUJO_SOURCE_LINKS } from "../../shared/config";
import type { HyakujoMediaKey, HyakujoRssItem } from "../../shared/types";

interface HyakujoRssSidebarProps {
  items: HyakujoRssItem[];
}

const MEDIA_BADGE_STYLES: Record<HyakujoMediaKey, string> = {
  nishinippon: "bg-sky-100 text-sky-900",
  nhk: "bg-indigo-100 text-indigo-900",
  tnc: "bg-orange-100 text-orange-900",
  rkb: "bg-rose-100 text-rose-900",
  kbc: "bg-emerald-100 text-emerald-900",
  tvq: "bg-amber-100 text-amber-900",
  other: "bg-mirai-surface-grouped text-mirai-text-secondary",
};

const INITIAL_VISIBLE_NEWS_COUNT = 6;

export function HyakujoRssSidebar({ items }: HyakujoRssSidebarProps) {
  const [selectedMedia, setSelectedMedia] = useState<string>("all");
  const [showAllNews, setShowAllNews] = useState(false);

  const mediaOptions = useMemo(() => {
    const unique = new Set<string>();
    for (const item of items) {
      unique.add(item.media);
    }
    return Array.from(unique);
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedMedia === "all") return items;
    return items.filter((item) => item.media === selectedMedia);
  }, [items, selectedMedia]);

  const visibleItems = showAllNews
    ? filteredItems
    : filteredItems.slice(0, INITIAL_VISIBLE_NEWS_COUNT);
  const remainingCount = filteredItems.length - visibleItems.length;

  return (
    <div className="space-y-6">
      {/* 関連ニュース（主要メディア RSS） */}
      <section className="overflow-hidden rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-rounded text-base font-bold text-mirai-text">
            <Newspaper className="size-4 text-pref-accent" />
            <span>関連ニュース（主要メディア）</span>
          </h2>
          <span className="text-xs font-medium text-mirai-text-muted">
            {filteredItems.length}件
          </span>
        </div>

        {/* 媒体フィルターチップ */}
        {mediaOptions.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-pressed={selectedMedia === "all"}
              onClick={() => setSelectedMedia("all")}
              className={cn(
                "h-auto min-h-7 max-w-full whitespace-normal rounded-full px-2.5 py-1 text-left text-xs font-medium",
                selectedMedia === "all"
                  ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                  : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
              )}
            >
              すべて
            </Button>
            {mediaOptions.map((media) => (
              <Button
                key={media}
                type="button"
                variant="ghost"
                size="sm"
                aria-pressed={selectedMedia === media}
                onClick={() => setSelectedMedia(media)}
                className={cn(
                  "h-auto min-h-7 max-w-full whitespace-normal rounded-full px-2.5 py-1 text-left text-xs font-medium",
                  selectedMedia === media
                    ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                    : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                )}
              >
                {media}
              </Button>
            ))}
          </div>
        )}

        {/* 記事リスト（PCでは2カラムグリッド・初期6件表示） */}
        {visibleItems.length > 0 ? (
          <>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {visibleItems.map((item) => (
                <li key={item.id} className="min-w-0">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full rounded-xl border border-pref-divider bg-pref-surface-sub p-3.5 transition-colors hover:border-pref-pill-bg hover:bg-pref-surface-tint"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-block rounded-full px-2 py-0.5 text-[11px] font-bold",
                          MEDIA_BADGE_STYLES[item.mediaKey]
                        )}
                      >
                        {item.media}
                      </span>
                      {item.dateLabel && (
                        <time className="text-[11px] text-mirai-text-muted">
                          {item.dateLabel}
                        </time>
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 break-words text-xs font-medium leading-relaxed text-mirai-text group-hover:text-pref-accent group-hover:underline sm:text-sm">
                      {item.title}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
            {filteredItems.length > INITIAL_VISIBLE_NEWS_COUNT && (
              <div className="mt-4 text-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAllNews((prev) => !prev)}
                  className="border-pref-pill-bg bg-pref-surface-tint text-xs font-bold text-pref-accent-deep hover:bg-pref-pill-bg/60"
                >
                  {showAllNews
                    ? "ニュースを折りたたむ"
                    : `もっと見る（残り ${remainingCount}件）`}
                </Button>
              </div>
            )}
          </>
        ) : (
          <p className="mt-4 rounded-xl bg-mirai-surface-grouped p-4 text-xs leading-relaxed text-mirai-text-subtle">
            現在表示できる関連ニュースを取得できませんでした。時間をおいて再度ご覧ください。
          </p>
        )}

        <p className="mt-4 flex items-center gap-1.5 border-t border-pref-divider pt-3 text-[11px] text-mirai-text-muted">
          <RefreshCw className="size-3 shrink-0" />
          <span>約1時間ごとに自動更新（外部RSSフィードより取得）</span>
        </p>
      </section>

      {/* 動画出典・公式リンク集 */}
      <section className="overflow-hidden rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs sm:p-6">
        <h2 className="flex items-center gap-2 font-rounded text-base font-bold text-mirai-text">
          <Tv className="size-4 text-pref-accent" />
          <span>動画出典・公式リンク集</span>
        </h2>
        <ul className="mt-3 grid gap-2.5 md:grid-cols-2">
          {HYAKUJO_SOURCE_LINKS.map((link) => (
            <li key={link.url} className="min-w-0">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start justify-between gap-2 rounded-xl border border-pref-divider bg-pref-surface-sub p-3.5 transition-colors hover:border-pref-pill-bg hover:bg-pref-surface-tint"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-pref-accent-deep group-hover:underline sm:text-sm">
                    {link.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-mirai-text-subtle">
                    {link.description}
                  </p>
                </div>
                <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-pref-accent" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
