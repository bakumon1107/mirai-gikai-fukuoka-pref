import "server-only";

import { HYAKUJO_RSS_FEEDS } from "../../shared/config";
import type { HyakujoRssFeedConfig, HyakujoRssItem } from "../../shared/types";
import {
  mergeAndSortRssItems,
  parseRssFeedXml,
} from "../../shared/utils/parse-rss-xml";

const RSS_REVALIDATE_SECONDS = 3600;
const RSS_FETCH_TIMEOUT_MS = 5000;
const RSS_MAX_ITEMS = 20;

async function fetchSingleFeed(
  feed: HyakujoRssFeedConfig
): Promise<HyakujoRssItem[]> {
  const response = await fetch(feed.url, {
    next: { revalidate: RSS_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(RSS_FETCH_TIMEOUT_MS),
    headers: {
      "User-Agent":
        "mirai-gikai-fukuoka-pref/1.0 (+https://github.com/bakumon1107/mirai-gikai-fukuoka-pref)",
      Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
    },
  });

  if (!response.ok) {
    return [];
  }

  const xml = await response.text();
  return parseRssFeedXml(xml, feed);
}

/**
 * 主要メディアの RSS フィードを並列取得し、百条委員会関連記事を統合して返す。
 * 一部フィードの失敗・タイムアウト時もページ表示をブロックせず取得できた分のみ返す。
 */
export async function loadHyakujoRss(): Promise<HyakujoRssItem[]> {
  const results = await Promise.allSettled(
    HYAKUJO_RSS_FEEDS.map((feed) => fetchSingleFeed(feed))
  );

  const collected: HyakujoRssItem[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      collected.push(...result.value);
    }
  }

  return mergeAndSortRssItems(collected, RSS_MAX_ITEMS);
}
