"""福岡県議会の公式サイトから議員名簿を作る。

Usage:
  python3 scrape-members.py <出力.json>

出力: {"asOf": "令和8年12月22日", "members": [...]}（五十音順）

- 集めるのは氏名・ふりがな・選挙区・会派・当選回数・所属委員会・公式ページのURLだけ。
  個人ページには住所・電話番号・生年月日も載っているが、サイトで使わないので取り出さない。
  ページの中身もファイルに残さない
- アクセスの間隔は2秒。robots.txt で禁止されている /giin/ と /m/giin/ は取得しない
"""

import html
import json
import re
import sys
import time
import urllib.request

BASE = "https://www.gikai.pref.fukuoka.lg.jp"
LIST_PATH = "/site/giin/all.html"
INDEX_PATH = "/site/giin/index.html"
PROFILE_RE = re.compile(r"^/site/giin/[a-z0-9-]+\.html$")
# 個人ページと委員会ごとの名簿が食い違うものの補正。委員会の名簿に合わせる（None は削除）。
# 名簿を取り直したら、まだ必要かを確かめること（2026-12-22 現在の名簿で確認）
COMMITTEE_FIXES = {
    ("ushijima", "子育て支援・人材育成調査特別委員会"): "子育て支援・人財育成調査特別委員会",
    ("toyofuku", "議会運営委員会"): None,
}
INVISIBLE_RE = re.compile("[\u200b\ufeff]")


def fetch(path):
    request = urllib.request.Request(BASE + path, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        body = response.read().decode("utf-8", errors="replace")
    time.sleep(2)
    return body


def to_text(fragment):
    """タグを除いて1行にまとめる"""
    text = html.unescape(re.sub(r"<[^>]+>", " ", fragment))
    return re.sub(r"\s+", " ", INVISIBLE_RE.sub("", text)).strip()


def to_lines(fragment):
    """改行・段落の区切りを残してテキストの行にする"""
    parts = re.split(r"<br\s*/?>|</(?:p|li|div)>|\n", fragment)
    return [line for line in map(to_text, parts) if line]


def parse_list(page):
    """五十音順の一覧から (氏名, ふりがな, 個人ページのパス) を取り出す"""
    members = []
    for row in re.findall(r"<tr[\s\S]*?</tr>", page):
        # 中身のないリンクが混ざっているので、文字のあるものだけを見る
        for href, label in re.findall(r'<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)</a>', row):
            if not PROFILE_RE.match(href) or not to_text(label):
                continue
            # ふりがながリンクの外に出ている行もあるので、リンクの先頭から行末までで見る
            match = re.match(r"^(.+?)\s*（(.+?)）", to_text(row[row.index(label) :]))
            if match:
                members.append((match.group(1).strip(), match.group(2).strip(), href))
            break
    return members


def parse_profile(page):
    """個人ページの表から、使う項目だけを取り出す"""
    rows = {}
    for row in re.findall(r"<tr[\s\S]*?</tr>", page):
        cells = re.findall(r"<t[hd][^>]*>([\s\S]*?)</t[hd]>", row)
        if len(cells) >= 2:
            rows[to_text(cells[0])] = cells[1]
    terms = re.search(r"\d+", to_text(rows.get("当選回数", "")).translate(str.maketrans("０１２３４５６７８９", "0123456789")))
    return {
        "district": to_text(rows.get("選挙区", "")) or None,
        "party": to_text(rows.get("会派", "")) or None,
        "termCount": int(terms.group(0)) if terms else None,
        "committees": to_lines(rows.get("所属委員会等", "")),
    }


def fix_committees(slug, committees):
    for (slug_part, wrong), right in COMMITTEE_FIXES.items():
        if slug_part in slug:
            committees = [right if c == wrong else c for c in committees]
    return [c for c in committees if c]


def main():
    as_of = re.search(r"（(令和\d+年\d+月\d+日)現在）", fetch(INDEX_PATH))
    members = []
    for name, kana, path in parse_list(fetch(LIST_PATH)):
        slug = path.rsplit("/", 1)[1].removesuffix(".html")
        profile = parse_profile(fetch(path))
        profile["committees"] = fix_committees(slug, profile["committees"])
        members.append({"slug": slug, "name": name, "nameKana": kana, **profile, "officialUrl": BASE + path})
        print(len(members), name, file=sys.stderr)
    with open(sys.argv[1], "w", encoding="utf-8") as f:
        json.dump({"asOf": as_of.group(1) if as_of else None, "members": members}, f, ensure_ascii=False, indent=2)
        f.write("\n")


if __name__ == "__main__":
    main()
