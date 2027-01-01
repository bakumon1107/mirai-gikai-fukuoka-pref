import { describe, expect, it } from "vitest";
import type { HyakujoRssFeedConfig } from "../types";
import {
  decodeXmlText,
  formatRssDateJst,
  isHyakujoRelatedArticle,
  mergeAndSortRssItems,
  parseRssFeedXml,
  resolveMediaInfo,
} from "./parse-rss-xml";

const GOOGLE_FEED: HyakujoRssFeedConfig = {
  id: "google",
  url: "https://news.google.com/rss/search?q=test",
  defaultMedia: "報道各社",
  defaultMediaKey: "other",
  detectMediaFromSource: true,
  requireKeywordFilter: true,
};

describe("decodeXmlText", () => {
  it("CDATA と HTML エンティティ（16進数参照含む）を安全にデコードする", () => {
    expect(decodeXmlText("<![CDATA[福岡県議会 &amp; 百条委]]>")).toBe(
      "福岡県議会 & 百条委"
    );
    expect(decodeXmlText("A &amp;lt; B &#x3042; &#12356;")).toBe(
      "A &lt; B あ い"
    );
  });

  it("Unicode 上限を超える不正な数値文字参照で例外を投げず元文字列を返す", () => {
    expect(decodeXmlText("不正参照 &#99999999; &#x110000; 正常 &#x3042;")).toBe(
      "不正参照 &#99999999; &#x110000; 正常 あ"
    );
  });
});

describe("resolveMediaInfo", () => {
  it("主要福岡メディアを適切な mediaKey へマッピングする", () => {
    expect(resolveMediaInfo("西日本新聞me", "報道各社", "other")).toEqual({
      media: "西日本新聞",
      mediaKey: "nishinippon",
    });
    expect(resolveMediaInfo("TNCテレビ西日本", "報道各社", "other")).toEqual({
      media: "TNCテレビ西日本",
      mediaKey: "tnc",
    });
    expect(resolveMediaInfo("RKB毎日放送", "報道各社", "other")).toEqual({
      media: "RKB毎日放送",
      mediaKey: "rkb",
    });
  });
});

describe("isHyakujoRelatedArticle", () => {
  it("福岡県議会・百条委員会関連のみ true を返す", () => {
    expect(
      isHyakujoRelatedArticle("福岡県議会の百条委員会で初の証人尋問", "")
    ).toBe(true);
    expect(
      isHyakujoRelatedArticle("兵庫県議会の百条委員会が報告書を提出", "")
    ).toBe(false);
    expect(
      isHyakujoRelatedArticle("福岡市で新しい商業施設がオープン", "")
    ).toBe(false);
  });
});

describe("parseRssFeedXml", () => {
  it("RSS 2.0 XML から関連ニュースを抽出し、危険な URL や無関係記事を除外する", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <rss version="2.0">
        <channel>
          <item>
            <title>福岡県議会の百条委員会で初の証人尋問 - 西日本新聞</title>
            <link>https://www.nishinippon.co.jp/item/12345/</link>
            <pubDate>Thu, 10 Dec 2026 06:40:00 GMT</pubDate>
            <source url="https://www.nishinippon.co.jp">西日本新聞</source>
          </item>
          <item>
            <title>福岡県議会 百条委 危険リンク - TNC</title>
            <link>javascript:alert(1)</link>
            <pubDate>Thu, 10 Dec 2026 07:00:00 GMT</pubDate>
            <source>TNCテレビ西日本</source>
          </item>
          <item>
            <title>無関係な天気ニュース - NHK</title>
            <link>https://www.nhk.or.jp/weather</link>
            <pubDate>Thu, 10 Dec 2026 07:00:00 GMT</pubDate>
            <source>NHK</source>
          </item>
        </channel>
      </rss>`;

    const items = parseRssFeedXml(xml, GOOGLE_FEED);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      media: "西日本新聞",
      mediaKey: "nishinippon",
      title: "福岡県議会の百条委員会で初の証人尋問",
      url: "https://www.nishinippon.co.jp/item/12345/",
      dateLabel: "2026/12/10 15:40",
    });
  });
});

describe("mergeAndSortRssItems", () => {
  it("URL・タイトルの重複を除き公開日時降順で上限件数を返す", () => {
    const result = mergeAndSortRssItems(
      [
        {
          id: "1",
          media: "西日本新聞",
          mediaKey: "nishinippon",
          publishedAt: "2026-12-10T05:00:00.000Z",
          dateLabel: formatRssDateJst("2026-12-10T05:00:00.000Z"),
          title: "記事A",
          url: "https://example.com/a",
        },
        {
          id: "2",
          media: "NHK",
          mediaKey: "nhk",
          publishedAt: "2026-12-10T08:00:00.000Z",
          dateLabel: formatRssDateJst("2026-12-10T08:00:00.000Z"),
          title: "記事B",
          url: "https://example.com/b",
        },
        {
          id: "3",
          media: "西日本新聞",
          mediaKey: "nishinippon",
          publishedAt: "2026-12-10T04:00:00.000Z",
          dateLabel: formatRssDateJst("2026-12-10T04:00:00.000Z"),
          title: "記事A",
          url: "https://example.com/a-dup",
        },
      ],
      10
    );

    expect(result.map((i) => i.title)).toEqual(["記事B", "記事A"]);
  });

  it.each([
    ["丸括弧と空白", "歪んだ構造 (FRIDAY)", "歪んだ構造（FRIDAY）"],
    [
      "カギ括弧・中点・疑問符",
      "「記憶にない」シャンパン・ワイン?",
      "｢記憶にない｣シャンパン･ワイン？",
    ],
  ])("%sの全角・半角だけが違う見出しは1件にまとめ、表記は変えない", (_label, first, second) => {
    const base = {
      media: "報道各社",
      mediaKey: "other" as const,
      publishedAt: "2026-12-29T02:00:43.000Z",
      dateLabel: "2026/12/29 11:00",
    };
    const result = mergeAndSortRssItems([
      { ...base, id: "1", title: first, url: "https://example.com/1" },
      { ...base, id: "2", title: second, url: "https://example.com/2" },
    ]);

    expect(result.map((i) => i.title)).toEqual([first]);
  });
});
