---
name: committee-minutes-ai
description: 委員会議事録の「主な質疑」「会議・議題の要約」をAI生成してDBに反映する。委員会アーカイブ（/committees）のコンテンツ作成を依頼されたら使用。
---

# 委員会議事録の主な質疑・要約生成スキル

委員会議事録アーカイブ（`/committees` ページ群）の市民向けコンテンツを生成し、DBに反映する手順。設計の背景は `docs/20260718_1330_委員会議事録アーカイブ設計.md` を参照。

## 全体像

```
docs/data/committee-minutes/<年>/<開催日>_<スラッグ>_<DocumentID>.json  ← スクレイパー出力（原文。.gitignore 対象でコミットしない）
        ↓ ①このスキルでAI生成
docs/data/committee-minutes/<年>/ai/<DocumentID>.json                 ← パッチファイル（コミットするのはこれだけ）
        ↓ ②ユーザー確認（必須！）
        ↓ ③適用スクリプト
committee_meetings.summary / committee_meeting_topics.summary・exchanges
```

- 生成済み・未生成の確認: `ls docs/data/committee-minutes/2026/ai/` と元データの差分を見る
- 会議の規模は元JSONの `speechCount` で分かる。**300発言超の予算特別委員会は1会議ずつ**、常任委は数会議まとめてでよい

## ① パッチファイルの生成

元JSON（`speeches` 配列）を読み、以下の形式で `ai/<DocumentID>.json` を作る：

```json
{
  "documentId": 6618,
  "meetingSummary": "会議全体の要約（2〜3文）",
  "topicSummaries": [{ "topicOrder": 1, "summary": "何が報告され、どう決まったか（1〜2文）" }],
  "topicExchanges": [
    {
      "topicOrder": 1,
      "exchanges": [
        { "question": "問いの要約", "answer": "答弁の要約", "sourceVoiceNos": [14, 16] },
        { "question": "意見・要望の要約", "answer": null, "sourceVoiceNos": [19] }
      ]
    }
  ]
}
```

- 発言ごとの言い換え（`speechSimpleTexts`）は**廃止**。画面にも出ない。過去のパッチには残っているが、新しく書かない
- **原文はサイトに載せず、公式の議事録へリンクする**。原文ファイルを新しくコミットしない

- `topicSummaries` は DB の `committee_meeting_topics`（`topic_order`）に対応。議題一覧は元JSONからは分からないため、`curl` でローカルDB REST（`committee_meeting_topics?select=topic_order,title&...`）を引くか、`docker exec supabase_db_mirai-gikai-fukuoka-pref psql` で確認する
- 機械抽出の議題が実態に合わない（質疑が長いのに1議題・「その他」に実質的な議論がある等）ときは、`topicSummaries: []` にして `manualTopics: [{ "topicOrder", "title", "summary", "startVoiceNo", "endVoiceNo" }]` を書く。適用スクリプトは既存の議題を番号ごとに置き換え、足りない分を追加する。行は削除しないので、手動議題のほうが少ない会議では中止する

### 主な質疑（topicExchanges）の書き方

- **1つの話題につき1組**。話題が多ければ組数は増えてよい（大事なのは1組ずつが短い要約であること。検査の上限は20組）。質疑のない議題は `exchanges: []` にする。全議題ぶん書く
- 県民の生活や県の方針に関わる問答を優先し、開会・採決・指名・資料の確認などの進行は省く。同じ話題の再質問は1組にまとめる
- `question` は80字以内、`answer` は120字以内。常体（「〜か。」「〜している。」）で書く。議題の要約（です・ます調）とは文体を分ける
- 答弁を伴わない意見・要望は `answer: null`（画面では「意見」と表示）。同じ発言の中に質問と要望があれば分ける
- 答弁になっていない・はっきり答えていないときは、そのとおりに書く（例:「手元に正確な台数はないが、…」）
- `sourceVoiceNos` に根拠の発言番号を必ず書く。**質問・意見を述べた委員の発言を必ず含める**（委員長の指名の番号と取り違えない）。検査で数値をその発言と照合し、反映時に質問した議員の氏名（`exchanges[].questioners`）をここから求める。番号そのものはDBに入らない

### 文体ルール（最重要）

1. **政治に詳しくない中学生でも伝わる**表現。専門用語には短い説明を添える（例:「BRT案（バスを専用道路で走らせる案）」「平成筑豊鉄道（筑豊地域を走るローカル鉄道）」）。ただし**原文にない事実を説明として足さない**（制度の対象・年数・金額などを推測で書かない）
2. 会議・議題の要約はです・ます調、主な質疑は常体で統一する
3. **数値は必ず原文と照合**する。漢数字は算用数字に直す（二千六百十八万人→約2,618万人）。「2万6,000円とか2万7,000円」のように原文が省略した単位は補い、**期間・時点・比較対象・範囲**（「11月末時点の暫定値」「前年同期比」「この1週間で」「県内の被害の約8割」等）は落とさない。**国の目標と県の目標**、全体と内訳を取り違えない
4. 中国語簡体字・繁体字（议・务・该 等）を混入させない
5. 会議全体の要約は2〜3文で「何が報告され、何が決まり、どんな質問が出たか」を結論から。**議題の要約は1〜2文で「何が報告され、どう決まったか」だけ**にし、質疑の中身は主な質疑に任せる
6. 発言者の言い切りの強さを変えない。「たぶん…と思います」「〜と考えている」などのぼかしは残し、断定に書き換えない。原文にない因果関係・包含関係（「AはBの一部」等）を作らない

### 機械検査（必須）

パッチを書いたら、ユーザーに見せる前に必ず検査する（リポジトリルートで実行）：

```bash
# 1会議（auto_topics.json を渡すと topicSummaries の番号も照合する。省略可）
python3 -I packages/seed/fukuoka/check-committee-ai-patch.py \
  docs/data/committee-minutes/2026/<開催日>_<slug>_<id>.json docs/data/committee-minutes/2026/ai/<id>.json
# その年の全パッチ（回帰確認）
python3 -I packages/seed/fukuoka/check-committee-ai-patch.py --dir docs/data/committee-minutes/2026
```

- **ERROR は0になるまで直す**: 主な質疑の抜け・組数・長さ・根拠の発言番号、議題番号・範囲、簡体字
- **WARN は原文を見直す**: 原文（主な質疑は根拠の発言）に見当たらない数値。原文どおりで正しい場合（原文の誤記を直した等）は、ユーザーへの提示時にその旨を書く

## ② ユーザー確認（スキップ禁止）

CLAUDE.md「AI生成コンテンツのDB更新ルール」に従い、**DB反映前に必ず生成内容を提示して承認を得る**。提示時は機械検査の結果と自己レビュー（日本語の自然さ・数値の整合・文字コード）の結果も添える。全文が長い場合は、会議全体要約＋議題要約＋主な質疑の代表例を示し、パッチファイルのパスを案内する。

## ③ DB反映

```bash
cd packages/seed
npx tsx --env-file=../../.env fukuoka/apply-committee-ai-content.ts
```

- 省略時は `ai/` ディレクトリの**全ファイル**を処理する（再実行は冪等・上書き）。`--ids 1007652,1007676` で会議を絞れる
- ローカルpref DBの接続は `.env`（port 54531）経由。本番反映はPRマージ後に `.env.production` で別途指示を受けてから

## ④ 検証

```bash
cd /path/to/worktree && npx dotenv -e .env -- pnpm --filter web dev  # port 3002
```

- `/committees/<slug>/<DocumentID>` … 全体要約（ヘッダー内）・議題要約・主な質疑が出るか。「公式の議事録を見る」で正しい会議が開くか

## 関連ファイル

- スクレイパー: `packages/seed/fukuoka/scrape-committee-minutes.ts`（再取得・翌年分は `--year`）
- 初回シード: `packages/seed/fukuoka/seed-committee-meetings.ts`（議題の機械抽出込み）
- AI反映: `packages/seed/fukuoka/apply-committee-ai-content.ts`
- 機械検査: `packages/seed/fukuoka/check-committee-ai-patch.py`
- 出典URLの修正: `packages/seed/fukuoka/fix-minutes-source-urls.ts`（リニューアルで切れた旧URLの対応表）
- 表示ロジック: `web/src/features/committee-minutes/`

## 既知の注意点

- 発言者名が「◯堀\n大助委員」のように改行で分断された過去データがある。パッチ生成時は文脈から正しい発言者（この例では堀大助委員＝委員）として扱うこと
- 予算特別委員会の部局別審査日は議題が「◯款…の審査」1件のみ。質疑が多く1議題では読みづらいので、話題ごとの `manualTopics` に分けてから主な質疑を書く
- 議題ゼロの会議（正副委員長互選など）は `topicSummaries: []` とし、`meetingSummary` に手続き内容を1文で書く
