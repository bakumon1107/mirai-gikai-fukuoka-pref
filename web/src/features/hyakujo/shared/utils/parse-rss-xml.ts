import type {
  HyakujoMediaKey,
  HyakujoRssFeedConfig,
  HyakujoRssItem,
} from "../types";
import { isSafeHttpUrl } from "./build-youtube-url";

const REQUIRED_KEYWORDS = [
  "百条委員会",
  "百条委",
  "証人尋問",
  "公文書偽造",
  "公文書改ざん",
  "金銭授受",
];

const FUKUOKA_CONTEXT_KEYWORDS = [
  "福岡",
  "中尾",
  "吉松",
  "江藤",
  "樋口",
  "蔵内",
  "原口",
];

/**
 * XML の CDATA ラッパーと基本的な HTML エンティティを復元する。
 */
export function decodeXmlText(raw: string): string {
  const withoutCdata = raw
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .trim();

  return withoutCdata
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (match, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isInteger(code) && code >= 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/&#(\d+);/g, (match, num: string) => {
      const code = Number(num);
      return Number.isInteger(code) && code >= 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    })
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * 媒体名文字列から表示用ラベルと mediaKey を判定する。
 */
export function resolveMediaInfo(
  sourceName: string,
  fallbackMedia: string,
  fallbackKey: HyakujoMediaKey
): { media: string; mediaKey: HyakujoMediaKey } {
  const normalized = sourceName.trim();
  if (!normalized) {
    return { media: fallbackMedia, mediaKey: fallbackKey };
  }

  if (normalized.includes("西日本新聞")) {
    return { media: "西日本新聞", mediaKey: "nishinippon" };
  }
  if (normalized.includes("NHK") || normalized.includes("ＮＨＫ")) {
    return { media: "NHK", mediaKey: "nhk" };
  }
  if (normalized.includes("テレビ西日本") || normalized.includes("TNC")) {
    return { media: "TNCテレビ西日本", mediaKey: "tnc" };
  }
  if (normalized.includes("RKB") || normalized.includes("ＲＫＢ")) {
    return { media: "RKB毎日放送", mediaKey: "rkb" };
  }
  if (
    normalized.includes("九州朝日放送") ||
    normalized.includes("KBC") ||
    normalized.includes("ＫＢＣ")
  ) {
    return { media: "KBC九州朝日放送", mediaKey: "kbc" };
  }
  if (normalized.includes("テレQ") || normalized.includes("TVQ")) {
    return { media: "テレQ", mediaKey: "tvq" };
  }

  return { media: normalized, mediaKey: "other" };
}

/**
 * ISO日時文字列を JST 表示用 (`YYYY/MM/DD HH:MM`) へ整形する。
 */
export function formatRssDateJst(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const formatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return `${get("year")}/${get("month")}/${get("day")} ${get("hour")}:${get("minute")}`;
}

/**
 * 福岡県議会・百条委員会に関する記事かを判定する。
 */
export function isHyakujoRelatedArticle(
  title: string,
  description: string
): boolean {
  const combined = `${title} ${description}`;
  const hasTopicKeyword = REQUIRED_KEYWORDS.some((kw) => combined.includes(kw));
  if (!hasTopicKeyword) return false;

  return FUKUOKA_CONTEXT_KEYWORDS.some((kw) => combined.includes(kw));
}

function extractTagContent(block: string, tagName: string): string {
  const regex = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)</${tagName}>`,
    "i"
  );
  const match = block.match(regex);
  return match ? decodeXmlText(match[1]) : "";
}

function extractAtomLink(block: string): string {
  const hrefMatch = block.match(/<link[^>]*\shref=["']([^"']+)["'][^>]*\/?>/i);
  return hrefMatch ? decodeXmlText(hrefMatch[1]) : "";
}

/**
 * RSS 2.0 / Atom XML から記事アイテムを抽出し、安全検証・キーワード絞り込みを行う。
 */
export function parseRssFeedXml(
  xml: string,
  feed: HyakujoRssFeedConfig
): HyakujoRssItem[] {
  const items: HyakujoRssItem[] = [];

  const rssItemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  const atomEntryMatches =
    rssItemMatches.length === 0
      ? (xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? [])
      : [];

  const blocks = rssItemMatches.length > 0 ? rssItemMatches : atomEntryMatches;

  for (const [index, block] of blocks.entries()) {
    const rawTitle = extractTagContent(block, "title");
    const rawLink = extractTagContent(block, "link") || extractAtomLink(block);
    const description =
      extractTagContent(block, "description") ||
      extractTagContent(block, "summary");
    const pubDateRaw =
      extractTagContent(block, "pubDate") ||
      extractTagContent(block, "published") ||
      extractTagContent(block, "updated") ||
      extractTagContent(block, "dc:date");
    const sourceRaw = extractTagContent(block, "source");

    if (!rawTitle || !rawLink || !isSafeHttpUrl(rawLink)) {
      continue;
    }

    if (
      feed.requireKeywordFilter &&
      !isHyakujoRelatedArticle(rawTitle, description)
    ) {
      continue;
    }

    // Google ニュースのタイトル末尾に付く " - 媒体名" を除去してスッキリ表示する
    const cleanTitle =
      feed.detectMediaFromSource && sourceRaw
        ? rawTitle
            .replace(new RegExp(`\\s*-\\s*${escapeRegExp(sourceRaw)}$`), "")
            .trim()
        : rawTitle;

    const { media, mediaKey } = feed.detectMediaFromSource
      ? resolveMediaInfo(sourceRaw, feed.defaultMedia, feed.defaultMediaKey)
      : { media: feed.defaultMedia, mediaKey: feed.defaultMediaKey };

    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : null;
    const publishedAt =
      parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toISOString()
        : new Date(0).toISOString();

    items.push({
      id: `${feed.id}-${index}-${rawLink}`,
      media,
      mediaKey,
      publishedAt,
      dateLabel:
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? formatRssDateJst(publishedAt)
          : "",
      title: cleanTitle,
      url: rawLink,
    });
  }

  return items;
}

/**
 * 複数フィードから集めた記事を重複排除・公開日時降順ソートして上限件数に丸める。
 */
export function mergeAndSortRssItems(
  items: readonly HyakujoRssItem[],
  limit = 20
): HyakujoRssItem[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const deduped: HyakujoRssItem[] = [];

  const sorted = [...items].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );

  for (const item of sorted) {
    // 配信元により括弧や記号の全角・半角が異なるため、揃えてから比較する
    const normalizedTitle = item.title.normalize("NFKC").replace(/\s+/g, "");
    if (seenUrls.has(item.url) || seenTitles.has(normalizedTitle)) {
      continue;
    }
    seenUrls.add(item.url);
    seenTitles.add(normalizedTitle);
    deduped.push(item);
    if (deduped.length >= limit) {
      break;
    }
  }

  return deduped;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
