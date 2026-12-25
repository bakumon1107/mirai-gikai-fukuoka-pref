"""委員会議事録のAIパッチ（docs/data/committee-minutes/<年>/ai/<id>.json）を機械的に検査する。

Usage:
  python3 check-committee-ai-patch.py <raw.json> <ai_patch.json> [<auto_topics.json>] [--report <out.json>]
  python3 check-committee-ai-patch.py --dir docs/data/committee-minutes/2026   # ai/ の全パッチを検査

  auto_topics.json は seed 時に機械抽出される議題（[{topicOrder,...}]）。省略すると
  topicSummaries の番号照合だけを飛ばす（--dir では常に省略扱い）。

エラー（終了コード1）:
  - 形式の誤り、documentId の不一致、存在しない発言番号への simpleText
  - 「指名だけ」「言いかけだけ（令和……）」以外の発言に simpleText がない
  - 「指名だけ」の発言に原文より大幅に長い simpleText がある（次の発言の中身がずれて入っている）
  - 議題: manualTopics の番号が1からの連番でない・範囲が発言の外・開始>終了・前の議題より前に戻る
          topicSummaries の番号が自動抽出の議題と一致しない
  - 中国語の簡体字の混入
  - 原文の〔…〕行（場内の様子）が simpleText に残っていない
警告（終了コードには影響しない。原文を見直し、正しければ理由を申し送る）:
  - simpleText の末尾が次の発言者への指名（「〇〇委員、どうぞ。」）なのに、原文の発言にはその指名がない
    （次の発言の中身が混ざっているサイン）
  - simpleText・要約の数値（10以上）が原文の数値に見当たらない
  - 会議全体の要約が4文以上
"""

import glob
import json
import os
import re
import sys

# web/src/features/committee-minutes/shared/utils/normalize-speeches.ts の NAME_CALL_RE と同じ。
# UIはこれに当たる委員長の発言を「▷ 〇〇課長。」と小さく表示し、simpleText を使わない。
NAME_CALL_RE = re.compile(
    r"^[^\n]{1,30}(課長|部長|局長|次長|室長|理事|監|所長|委員|議員|知事|副知事|教育長|本部長|書記)。$"
)
SIMPLIFIED_RE = re.compile(r"[议务该这说时们个为关发对实现经过问题见间进还样么]")
BRACKET_RE = re.compile(r"〔[^〕]+〕")
# 「…松本委員、どうぞ。」「…東総務部長。」のように指名で終わる文
TRAILING_CALL_RE = re.compile(
    r"([^\s。、「」]{1,20}(?:課長|部長|局長|次長|室長|理事|監|所長|委員|議員|知事|副知事|教育長|本部長|書記))(?:、どうぞ)?。\s*$"
)


# normalize-speeches.ts の CUT_OFF_FRAGMENT_RE と同じ。「令和……」のような言いかけだけの発言は、
# わかりやすい表現モードでは表示しないので simpleText は不要
CUT_OFF_FRAGMENT_RE = re.compile(r"^[^。？！\n…‥]+[…‥]+$")
CUT_OFF_FRAGMENT_MAX_LENGTH = 15  # 省略記号も含めた全体の文字数


def is_name_call(s):
    return s.get("speakerType") == "chairperson" and bool(NAME_CALL_RE.match(s["text"].strip()))


def is_cut_off_fragment(s):
    text = s["text"].strip()
    return len(text) <= CUT_OFF_FRAGMENT_MAX_LENGTH and bool(CUT_OFF_FRAGMENT_RE.match(text))


def needs_simple_text(s):
    return not is_name_call(s) and not is_cut_off_fragment(s)


def norm_bracket(x):
    # 原文の括弧の欠け（〔なし」と…〕）や字間の空白の違いは問わない
    return re.sub(r"[「」\s　]", "", x)


# --- 数値の照合 ---
KDIG = {"〇": 0, "零": 0, "一": 1, "二": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
KSMALL = {"十": 10, "百": 100, "千": 1000}
KBIG = {"万": 10**4, "億": 10**8, "兆": 10**12}
FW = str.maketrans("０１２３４５６７８９．，", "0123456789.,")


def kanji_to_int(s):
    if all(c in KDIG for c in s):  # 二〇二五 のような桁並び
        return int("".join(str(KDIG[c]) for c in s))
    total = section = digit = 0
    for c in s:
        if c in KDIG:
            digit = KDIG[c]
        elif c in KSMALL:
            section += (digit or 1) * KSMALL[c]
            digit = 0
        elif c in KBIG:
            total += (section + digit) * KBIG[c]
            section = digit = 0
    return total + section + digit


def source_numbers(text):
    nums = set()
    text = re.sub(r"[ 　]", "", text.translate(FW))  # 「午 前 十 時」のような字間の空白を詰める
    for m in re.finditer(r"([〇零一二三四五六七八九十百千万億兆]+)・([〇零一二三四五六七八九]+)([万億兆]?)", text):
        # 「三・八万円」→ 3.8 と 38000 の両方
        a, b, unit = m.groups()
        dec = f"{kanji_to_int(a)}.{''.join(str(KDIG[c]) for c in b)}"
        nums.add(dec)
        if unit:
            nums.add(str(round(float(dec) * KBIG[unit])))
    for m in re.finditer(r"[〇零一二三四五六七八九十百千万億兆]+", text):
        nums.add(str(kanji_to_int(m.group(0))))
    for m in re.finditer(r"\d[\d,]*(?:\.\d+)?", text):
        nums.add(m.group(0).replace(",", ""))
    return nums


def simple_numbers(text):
    """2万6,000 / 86億9,700万 のような表記を1つの数にまとめる"""
    nums = set()
    for m in re.finditer(r"(?:\d[\d,]*(?:\.\d+)?(?:兆|億|万))+(?:\d[\d,]*)?|\d[\d,]*(?:\.\d+)?", text):
        tok = m.group(0)
        if re.search(r"[兆億万]", tok):
            total = 0
            for num, unit in re.findall(r"(\d[\d,]*(?:\.\d+)?)(兆|億|万)?", tok):
                if not num:
                    continue
                total += float(num.replace(",", "")) * (KBIG[unit] if unit else 1)
            nums.add(str(int(total)) if total == int(total) else str(total))
        else:
            nums.add(tok.replace(",", ""))
    return nums


def check(raw, patch, auto):
    speeches = {s["voiceNo"]: s for s in raw["speeches"]}
    errors, warnings = [], []

    # --- 形式（適用スクリプトが前提にする項目と型。崩れていたら以降の検査はしない） ---
    shape = []
    if not isinstance(patch, dict):
        return ["パッチが JSON オブジェクトでない"], []
    for key in ("topicSummaries", "speechSimpleTexts"):
        if not isinstance(patch.get(key), list):
            shape.append(f"{key} が配列でない（なければ [] を書く）")
    if "manualTopics" in patch and not isinstance(patch["manualTopics"], list):
        shape.append("manualTopics が配列でない")
    for key, fields in (
        ("topicSummaries", {"topicOrder": int, "summary": str}),
        ("speechSimpleTexts", {"voiceNo": int, "simpleText": str}),
        ("manualTopics", {"topicOrder": int, "title": str, "summary": str, "startVoiceNo": int, "endVoiceNo": int}),
    ):
        items = patch.get(key)
        if not isinstance(items, list):
            continue
        for i, item in enumerate(items):
            if not isinstance(item, dict):
                shape.append(f"{key}[{i}] がオブジェクトでない")
                continue
            for f, typ in fields.items():
                if not isinstance(item.get(f), typ) or isinstance(item.get(f), bool):
                    shape.append(f"{key}[{i}].{f} がない・型が違う")
    if shape:
        return shape, []

    if patch.get("documentId") != raw["documentId"]:
        errors.append(f"documentId が原文と違う: {patch.get('documentId')} / {raw['documentId']}")
    if not isinstance(patch.get("meetingSummary"), str) or not patch["meetingSummary"].strip():
        errors.append("meetingSummary が空")
    texts = {}
    for t in patch.get("speechSimpleTexts", []):
        v = t.get("voiceNo")
        if v not in speeches:
            errors.append(f"存在しない発言番号に simpleText がある: {v}")
        elif not str(t.get("simpleText", "")).strip():
            errors.append(f"発言{v}: simpleText が空")
        if v in texts:
            errors.append(f"発言{v}: simpleText が重複している")
        texts[v] = t.get("simpleText", "")

    # --- 指名だけの発言（「○○課長。」）以外は simpleText 必須。指名だけには付けない ---
    missing = [v for v, s in speeches.items() if v not in texts and needs_simple_text(s)]
    if missing:
        errors.append(f"simpleText がない発言（指名だけではない）: {missing}")
    # 指名だけの発言は UI が原文を「▷」で出すので simpleText は使われない。付けても害はないが、
    # 原文より大幅に長い simpleText は次の発言の中身がずれて入っている
    shifted = [
        v
        for v, s in speeches.items()
        if v in texts and is_name_call(s) and len(texts[v]) > len(s["text"].strip()) * 2 + 20
    ]
    if shifted:
        errors.append(f"指名だけの発言に長い simpleText がある（次の発言の中身がずれて入っていないか）: {shifted}")

    # --- 次の発言の中身が混ざっていないか（警告） ---
    for v, x in texts.items():
        s = speeches.get(v)
        m = TRAILING_CALL_RE.search(x)
        if not s or not m:
            continue
        # 「徳田農林水産部長」→「徳田部長」のような役職の省略は許す（先頭2文字＝姓で照合）
        if m.group(1)[:2] not in re.sub(r"[\s　]", "", s["text"]):
            warnings.append(f"発言{v}: 末尾の「{m.group(0).strip()}」が原文のこの発言にない（次の発言が混ざっていないか）")

    # --- 議題 ---
    if patch.get("manualTopics"):
        mt = patch["manualTopics"]
        if [t.get("topicOrder") for t in mt] != list(range(1, len(mt) + 1)):
            errors.append("manualTopics の topicOrder が1からの連番でない")
        prev_start = 0
        for t in mt:
            for k in ("title", "summary"):
                if not str(t.get(k, "")).strip():
                    errors.append(f"議題{t.get('topicOrder')}: {k} が空")
            a, b = t.get("startVoiceNo"), t.get("endVoiceNo")
            if a not in speeches or b not in speeches:
                errors.append(f"議題{t.get('topicOrder')}: 範囲 {a}-{b} が発言の外")
            elif a > b:
                errors.append(f"議題{t.get('topicOrder')}: 開始 {a} > 終了 {b}")
            elif a < prev_start:
                errors.append(f"議題{t.get('topicOrder')}: 前の議題より前から始まっている")
            else:
                prev_start = a
        if patch.get("topicSummaries"):
            errors.append("manualTopics を使うときは topicSummaries を空にする")
    else:
        for t in patch.get("topicSummaries", []):
            if not str(t.get("summary", "")).strip():
                errors.append(f"議題{t.get('topicOrder')}: summary が空")
        if auto is not None:
            got = sorted(t.get("topicOrder") for t in patch.get("topicSummaries", []))
            want = [t["topicOrder"] for t in auto]
            if got != want:
                errors.append(f"topicSummaries の番号 {got} が自動抽出の議題 {want} と一致しない")

    # --- 簡体字 ---
    bad = sorted(set(SIMPLIFIED_RE.findall(json.dumps(patch, ensure_ascii=False))))
    if bad:
        errors.append(f"中国語の簡体字の疑い: {bad}")

    # --- 〔…〕行が残っているか ---
    for v, s in speeches.items():
        if v not in texts:
            continue
        for m in BRACKET_RE.findall(s["text"]):
            if norm_bracket(m) not in norm_bracket(texts[v]):
                errors.append(f"発言{v}: 原文の {m} が simpleText にない")

    # --- 数値の照合（警告） ---
    src_nums = set()
    for s in speeches.values():
        src_nums |= source_numbers(s["text"])
    src_nums |= source_numbers(raw.get("title", ""))
    src_vals = sorted(float(n) for n in src_nums if re.fullmatch(r"\d+(?:\.\d+)?", n))

    def near_source(val):
        # 1,737.35㎡ → 約1,737㎡ のような小数の丸めと、1万以上の「約・余り」の丸め（差1％以内）を許す
        if any(abs(s - val) < 1 for s in src_vals):
            return True
        if val < 10000:
            return False
        # 「11万人を超え」「約27億円」のような上2桁だけの概数は10％、それ以外は1％まで許す
        digits = f"{val:.0f}".rstrip("0")
        tolerance = 0.1 if len(digits) <= 2 else 0.01
        return any(abs(s - val) <= val * tolerance for s in src_vals if s >= 10000)

    topics = patch.get("manualTopics") or patch.get("topicSummaries", [])
    summaries = [patch.get("meetingSummary", "")] + [t.get("summary", "") for t in topics]
    checked = [("要約", x) for x in summaries] + [(f"発言{v}", x) for v, x in texts.items()]
    unmatched = {}
    for where, x in checked:
        for n in simple_numbers(x):
            try:
                val = float(n)
            except ValueError:
                continue
            # 「12.0」と「12」の同値は near_source が扱う（末尾の0を文字列で削ると 1200→12 と誤一致する）
            if val < 10 or n in src_nums or near_source(val):
                continue
            unmatched.setdefault(n, []).append(where)
    for n, wheres in sorted(unmatched.items(), key=lambda kv: float(kv[0])):
        warnings.append(f"数値 {n} が原文に見当たらない（{', '.join(sorted(set(wheres))[:5])}）")

    n_sent = len([x for x in patch.get("meetingSummary", "").split("。") if x.strip()])
    if n_sent > 3:
        warnings.append(f"会議全体の要約が{n_sent}文（2〜3文が目安）")

    return errors, warnings


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def report(doc_id, errors, warnings):
    print(f"{doc_id}: errors {len(errors)} / warnings {len(warnings)}")
    for e in errors:
        print("  ERROR", e)
    for w in warnings:
        print("  WARN ", w)


def main(argv):
    if argv[:1] == ["--dir"]:
        if len(argv) < 2 or not os.path.isdir(os.path.join(argv[1], "ai")):
            print(f"検査対象のフォルダ（<年>/ai/ を含む）が見つからない: {argv[1:2]}")
            return 2
        year_dir = argv[1]
        raws = {}
        for p in glob.glob(os.path.join(year_dir, "*.json")):
            m = re.search(r"_(\d+)\.json$", p)
            if m:
                raws[int(m.group(1))] = p
        failed = 0
        patches = sorted(glob.glob(os.path.join(year_dir, "ai", "*.json")))
        if not patches:
            print(f"AIパッチが1件もない: {year_dir}/ai/")
            return 2
        for p in patches:
            doc_id = int(os.path.basename(p)[:-5])
            if doc_id not in raws:
                print(f"{doc_id}: 原文ファイルが見つからない")
                failed += 1
                continue
            errors, warnings = check(load(raws[doc_id]), load(p), None)
            report(doc_id, errors, warnings)
            failed += bool(errors)
        print(f"検査 {len(patches)} 件 / エラーあり {failed} 件")
        return 1 if failed else 0

    report_path = None
    if "--report" in argv:
        i = argv.index("--report")
        report_path = argv[i + 1]
        argv = argv[:i] + argv[i + 2 :]
    if len(argv) not in (2, 3):
        print(__doc__)
        return 2
    raw, patch = load(argv[0]), load(argv[1])
    auto = load(argv[2]) if len(argv) == 3 else None
    errors, warnings = check(raw, patch, auto)
    if report_path:
        with open(report_path, "w", encoding="utf-8") as f:
            json.dump({"documentId": raw["documentId"], "errors": errors, "warnings": warnings}, f, ensure_ascii=False, indent=1)
    report(raw["documentId"], errors, warnings)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
