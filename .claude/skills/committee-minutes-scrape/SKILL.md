---
name: committee-minutes-scrape
description: 福岡県議会 会議録検索システム（dbsr.jp）から委員会議事録の原文を取得してJSON化・DB投入する。新しい委員会の議事が追加されたときの掲載作業に使用。取得後の主な質疑・要約生成は committee-minutes-ai スキルへ続く。
---

# 委員会議事録スクレイピング・掲載スキル（新dbsr.jp対応）

福岡県議会 会議録検索システム（`https://www.pref.fukuoka.dbsr.jp`）から現行委員会の議事録を取得し、`committee_meetings` / `committee_meeting_topics` に投入するまでの手順。**「委員会の議事が追加になったので掲載して」**と言われたらこれを使う。

## 全体像（パイプライン）

```text
① スクレイプ   scrape-committee-minutes.ts   → docs/data/committee-minutes/<年>/<開催日>_<slug>_<source_document_id>.json（原文）
② seed        seed-committee-meetings.ts    → committee_meetings / committee_meeting_topics（原文＋機械抽出議題）
③ AI生成      committee-minutes-ai スキル    → docs/data/committee-minutes/<年>/ai/<source_document_id>.json（要約・議題要約・主な質疑）
④ ユーザー確認（必須）→ ⑤ apply-committee-ai-content.ts でDB反映
⑥ 公開        publish_status を published に更新（本番＋ローカル）
```

- 実行ディレクトリはすべて `packages/seed`。
- **原文（①の JSON）はコミットしない**（`.gitignore` 対象）。リポジトリに入れるのは `ai/` のパッチだけで、サイトでは公式の議事録へリンクする。
- 毎朝の自動取り込み（cron）が作った下書き PR を「登録して」と言われたら、原文は PR に入っていない。手元の `~/.local/state/committee-minutes-watch/pending/` から対象の原文を worktree の `docs/data/committee-minutes/<年>/` にコピーしてから②へ進む。pending の原文は「取得済み」の目印も兼ねるので消さない。
- 手作業でスクレイプした会議を登録したときも、原文を上の `pending/` に置く（置かないと cron が新着として取り直す）。
- **本番DBへは慎重に**：ローカルで①〜⑥を通してから、本番は「seed → （必要なら議題調整）→ apply → publish」を `--env-file=<リポジトリルート>/.env.production` で実行する。参照ページは既にデプロイ済みなので「先にDBを整えてから公開」で安全。

## ⚠️ 新サイト（Laravel版・2026年リニューアル）の要点

旧システム（URLパスにセッションID＋DocumentID、`Template=doc-page`）は**廃止**。新サイトは Laravel ベースで取得フローが全く違う。`scrape-committee-minutes.ts` は書き換え済み。

### 取得フロー（DbsrClient）
1. `GET /` … cookie（`XSRF-TOKEN`, `laravel_session`）を受け取る。**複数のSet-Cookieを保持するcookieジャーが必須**（`res.headers.getSetCookie()`）。
2. `GET /?Template=search-top` … 検索フォームのCSRFトークン `_token`（`<input name="_token" value="...">`）を得る。
3. `POST /100000` … `_token`, `QueryType=new`, `Template=list`, `ListType=text`, `Phrase=`（空＝全件）, `CabinetName[]=<委員会コード>`。レスポンスHTMLのリンク `/<session>?Template=document&Id=<Id>` からセッションパスを得る。
4. `GET /<session>?Template=document&Id=<Id>` … 本文HTML。発言は `<p class="voice__text">◯話者　本文<br/>…</p>`、発言番号は `data-voice_code` 属性、会議名は `command__docname`、開催日は一覧の `開催日:YYYY-MM-DD`。

### 委員会コード（CabinetName[]）→ slug（`NEW_SITE_COMMITTEES`）
- 常任委員会: `sc`=総務企画地域振興 / `ko_2`=厚生環境 / `cl`=商工労働 / `nr`=農林水産 / `ke`=県土整備 / `kt`=建築都市 / `bu`=文教 / `pl`=警察
- 調査特別委員会: `ai`=空港・交通インフラ / `kz`=子育て支援・人財育成 / `se`=再生可能エネルギー等 / `im`=国際化・多文化共生社会 / `wh`=ワンヘルス・地方分権等 / `si`=スポーツ立県
- その他: `gu`=議会運営（議案審査のある会議のみ収録） / `y`=予算特別 / `k`=決算特別

改選・改組で委員会が増減したら `?Template=search-top` の `CabinetName` セレクト（`＊` 付きは廃止済み）と突き合わせ、`NEW_SITE_COMMITTEES` と web の `committee-type.ts`（slug→種別）を両方更新する。**一覧に無い委員会は cron の自動検知でも拾われない**ので、漏れが疑われたらまずサイトの年別件数と `docs/data/committee-minutes/<年>/` を照合する。

### 🔑 DocumentId再採番とオフセット採番（重要な落とし穴）
リニューアルで**実Idが再採番**され、旧サイト由来の既存 `source_document_id` と**衝突する**（例: 新サイトの総務企画地域振興 Id=4580 ＝ 旧サイトの厚生環境委員会 4580）。`source_document_id` は `integer not null unique` で、ページURL `/committees/<slug>/<id>` のキーも兼ねるため衝突は致命的。

対策：**新サイト由来は `source_document_id = 実Id + NEW_SITE_ID_OFFSET(1,000,000)`** で採番し、id空間を分離する（`parse-committee-minutes.ts` の定数）。`source_url` は `buildNewSourceUrl(実Id)` が本物のリンク（`/1?Template=document&Id=<実Id>` … セッションパスは任意の数値でよく200が返る）を保つ。したがってページのキーは例 `1004580`、原文リンクは `?Id=4580`。

### 重複判定は「開催日＋slug」
Idが再採番されたため、取得済み判定は `source_document_id` ではなく**ファイル名の `<開催日>_<slug>`** で行う（`loadScrapedKeys`）。seed 側は `source_document_id` で重複判定するが、オフセット採番のおかげで既存とはぶつからない。

## ① スクレイプ

```bash
cd packages/seed
# 全現行委員会・2026年
npx tsx fukuoka/scrape-committee-minutes.ts --year 2026
# 委員会コードを絞る（追加分だけ取りたいとき）
npx tsx fukuoka/scrape-committee-minutes.ts --year 2026 --committee sc,nr
```

- リクエスト間 2秒ウェイト＋429/503はリトライ（30/60/120秒）。サーバー負荷に配慮。
- 既存の `<開催日>_<slug>_*.json` がある会議はスキップ。新規のみ保存。
- パース確認：話者種別の分布（chairperson/member/executive/unknown）、簡体字混入なし、先頭/末尾発言が自然か。

## ② seed（原文をDBへ）

```bash
npx tsx --env-file=../../.env fukuoka/seed-committee-meetings.ts          # ローカル
npx tsx --env-file=/…/.env.production fukuoka/seed-committee-meetings.ts  # 本番
```
`docs/data/committee-minutes/<年>/*.json` を全読み込みし、未登録（`source_document_id`）のみ投入。機械抽出の議題（`extractTopics`）も入る。

### 議題（committee_meeting_topics）の調整
`extractTopics` は「◯◯を議題といたします」等の宣言を機械抽出する。**質疑が長い会議や「その他」に実質的な議論がある場合、粗い1議題になりがち**。実態に合わせて手動議題にしたいときは：
1. AIパッチに `manualTopics`（`topicOrder/title/summary/startVoiceNo/endVoiceNo`）を書く。
2. `apply-committee-ai-content.ts` が既存の議題を番号ごとに置き換え、足りない分を追加する（冪等）。先に自動議題を削除する必要はない。手動議題のほうが既存の議題より少ない会議では、行を消さずに中止する。

## ③〜⑤ AI生成・確認・反映 → **committee-minutes-ai スキル** を参照

要約・議題要約・主な質疑の生成とDB反映は別スキル。パッチの `documentId` は **オフセット後の `source_document_id`**（例 `1004580`）にすること。**DB反映前のユーザー確認は必須**。

## ⑥ 公開

`committee_meetings.publish_status` を `published` にする。**必ず対象の `source_document_id` を明示**（`.in(...)`）し、全件更新を避ける。本番・ローカル両方で実行。

> 公開ゲート（リポジトリで `publish_status='published'` を絞る）と `publish-committee-meetings.ts` は別PRで導入。未マージの環境では repository にゲートが無く draft でも表示され得る点に注意（掲載時は published にすれば整合する）。

## チェックリスト
- [ ] `source_document_id` はオフセット後（実Id+1,000,000）／`source_url` は実Idのリンク
- [ ] 重複会議を作っていない（開催日＋slugで既存と照合）
- [ ] 議題が実態に合っている（粗ければ手動議題に）
- [ ] AI生成物はユーザー確認済み（数値照合・簡体字なし・要約はです/ます、主な質疑は常体）
- [ ] 原文の JSON をコミットしていない（`git status` で `ai/` だけになっている）
- [ ] ローカルで通してから本番へ／公開は対象id明示
