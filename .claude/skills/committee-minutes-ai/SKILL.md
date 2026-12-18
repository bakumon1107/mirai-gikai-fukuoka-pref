---
name: committee-minutes-ai
description: 委員会議事録の「わかりやすい表現」「会議・議題の要約」をAI生成してDBに反映する。委員会アーカイブ（/committees）のコンテンツ作成を依頼されたら使用。
---

# 委員会議事録のわかりやすい表現・要約生成スキル

委員会議事録アーカイブ（`/committees` ページ群）の市民向けコンテンツを生成し、DBに反映する手順。設計の背景は `docs/20260718_1330_委員会議事録アーカイブ設計.md` を参照。

## 全体像

```
docs/data/committee-minutes/<年>/<開催日>_<スラッグ>_<DocumentID>.json  ← スクレイパー出力（原文）
        ↓ ①このスキルでAI生成
docs/data/committee-minutes/<年>/ai/<DocumentID>.json                 ← パッチファイル
        ↓ ②ユーザー確認（必須！）
        ↓ ③適用スクリプト
committee_meetings.summary / committee_meeting_topics.summary / speeches[].simpleText
```

- 生成済み・未生成の確認: `ls docs/data/committee-minutes/2026/ai/` と元データの差分を見る
- 会議の規模は元JSONの `speechCount` で分かる。**300発言超の予算特別委員会は1会議ずつ**、常任委は数会議まとめてでよい

## ① パッチファイルの生成

元JSON（`speeches` 配列）を読み、以下の形式で `ai/<DocumentID>.json` を作る：

```json
{
  "documentId": 6618,
  "meetingSummary": "会議全体の要約（2〜3文）",
  "topicSummaries": [{ "topicOrder": 1, "summary": "議題の要約（2〜4文）" }],
  "speechSimpleTexts": [{ "voiceNo": 1, "simpleText": "わかりやすい表現の本文" }]
}
```

- `topicSummaries` は DB の `committee_meeting_topics`（`topic_order`）に対応。議題一覧は元JSONからは分からないため、`curl` でローカルDB REST（`committee_meeting_topics?select=topic_order,title&...`）を引くか、`docker exec supabase_db_mirai-gikai-fukuoka-pref psql` で確認する
- 機械抽出の議題が実態に合わない（質疑が長いのに1議題・「その他」に実質的な議論がある等）ときは、`topicSummaries: []` にして `manualTopics: [{ "topicOrder", "title", "summary", "startVoiceNo", "endVoiceNo" }]` を書く。適用スクリプトは**議題0件の会議にだけ**手動議題を入れるので、先に自動議題を削除する（committee-minutes-scrape スキル「議題の調整」参照）

### simpleText を付ける発言（抜け・ずれが過去に多発。厳守）

**「1発言 = 1 simpleText」。UIで▷表示になる指名だけの発言以外は、どんなに短くても全部に付ける。**

- **付けなくてよい**のは、委員長の発言で、全体が30字以内かつ役職名で終わる指名だけのもの（`normalize-speeches.ts` の `NAME_CALL_RE`）。例:「山田空港事業課長。」「ほかにありませんか。松本委員。」— UIは原文を▷で出し、simpleText を使わない
- **付ける**もの（過去に抜けた例）:
  - 1件目の発言（日付・開議時刻の行＋委員長の開会あいさつ）。日付・時刻の行から書き始める（例:「令和8年3月11日（水曜日）\n午前11時10分 開議\n…」）
  - 委員長の長めの進行発言:「次に、歳出予算補正…について、順次執行部の説明を求めます。〇〇部長。」「説明は終わりました。これより質疑を行います。…〇〇委員。」「ないようですので、〇款の質疑を終わります。次に…」
  - 予算特別委員会初日の、委員席・日程・審査方法・資料の扱いなどを諮る一連の発言（1つずつ別の発言）
  - 句点のない指名（「堺田水田農業振興課長」）、委員の短い依頼（「資料の説明をお願いします。」）
- 「令和……」のように**言いかけで遮られて途切れただけの短い発言**（`CUT_OFF_FRAGMENT_RE`）にも付けない。わかりやすい表現モードでは表示されず、原文モードでだけ出る
- **次の発言の中身を前の発言に混ぜない**。委員長が「説明は終わりました。質疑はありませんか。〔なし〕」と言い、次の発言で「ないようですので…次に〇〇部長。」と言っている場合、後半は**次の voiceNo** の simpleText にする。要約しながら書くと隣の発言と合体・ずれが起きやすいので、原文の voiceNo を1つずつ見て書く
- 大きな会議は30発言程度ずつに区切って書き、区切りごとに voiceNo の抜け・重複がないか確かめる

### 文体ルール（最重要）

1. **政治に詳しくない中学生でも伝わる**表現。専門用語には短い説明を添える（例:「BRT案（バスを専用道路で走らせる案）」「平成筑豊鉄道（筑豊地域を走るローカル鉄道）」）。ただし**原文にない事実を説明として足さない**（制度の対象・年数・金額などを推測で書かない）
2. です・ます調で統一。原文の一人称・立場（委員長/委員/県の担当者）を保つ
3. **数値は必ず原文と照合**する。漢数字は算用数字に直す（二千六百十八万人→約2,618万人）。「2万6,000円とか2万7,000円」のように原文が省略した単位は補い、**期間・時点・比較対象・範囲**（「11月末時点の暫定値」「前年同期比」「この1週間で」「県内の被害の約8割」等）は落とさない。**国の目標と県の目標**、全体と内訳を取り違えない
4. **〔…〕の場内の様子の行はすべてそのまま残す**（改行して独立行に）。〔「なし」と呼ぶ者がある〕〔「異議なし」と呼ぶ者がある〕だけでなく、〔総員起立〕〔黙祷〕〔正副委員長交代〕〔入室〕〔退室〕なども。UIが中央のシステムメッセージとして表示する
5. 中国語簡体字・繁体字（议・务・该 等）を混入させない
6. 要約は「何が報告され、何が決まり、どんな質問が出たか」を優先。結論を先に。会議全体の要約は2〜3文
7. 発言者の言い切りの強さを変えない。「たぶん…と思います」「〜と考えている」などのぼかしは残し、断定に書き換えない。原文にない因果関係・包含関係（「AはBの一部」等）を作らない

### 機械検査（必須）

パッチを書いたら、ユーザーに見せる前に必ず検査する（リポジトリルートで実行）：

```bash
# 1会議（auto_topics.json を渡すと topicSummaries の番号も照合する。省略可）
python3 -I packages/seed/fukuoka/check-committee-ai-patch.py \
  docs/data/committee-minutes/2026/<開催日>_<slug>_<id>.json docs/data/committee-minutes/2026/ai/<id>.json
# その年の全パッチ（回帰確認）
python3 -I packages/seed/fukuoka/check-committee-ai-patch.py --dir docs/data/committee-minutes/2026
```

- **ERROR は0になるまで直す**: simpleText の抜け、指名だけの発言への長い simpleText（ずれ）、〔…〕行の欠落、議題番号・範囲、簡体字
- **WARN は原文を見直す**: 原文に見当たらない数値、末尾の指名が原文にない（次の発言が混ざった疑い）。原文どおりで正しい場合（原文の誤記を直した等）は、ユーザーへの提示時にその旨を書く

## ② ユーザー確認（スキップ禁止）

CLAUDE.md「AI生成コンテンツのDB更新ルール」に従い、**DB反映前に必ず生成内容を提示して承認を得る**。提示時は機械検査の結果と自己レビュー（日本語の自然さ・数値の整合・文字コード）の結果も添える。全文が長い場合は、会議全体要約＋議題要約＋simpleTextの代表例を示し、パッチファイルのパスを案内する。

## ③ DB反映

```bash
cd packages/seed
npx tsx --env-file=../../.env fukuoka/apply-committee-ai-content.ts
```

- `ai/` ディレクトリの**全ファイル**を毎回処理する（再実行は冪等・上書き）
- ローカルpref DBの接続は `.env`（port 54531）経由。本番反映はPRマージ後に `.env.production` で別途指示を受けてから

## ④ 検証

```bash
cd /path/to/worktree && npx dotenv -e .env -- pnpm --filter web dev  # port 3002
```

- `/committees/<slug>/<DocumentID>` … 全体要約（ヘッダー内）と議題要約が出るか
- `/committees/<slug>/<DocumentID>/transcript` … デフォルト（わかりやすい表現）で「準備中」の注記が消え、simpleTextが表示されるか。「詳しく（原文）」との切替も確認

## 関連ファイル

- スクレイパー: `packages/seed/fukuoka/scrape-committee-minutes.ts`（再取得・翌年分は `--year`）
- 初回シード: `packages/seed/fukuoka/seed-committee-meetings.ts`（議題の機械抽出込み）
- AI反映: `packages/seed/fukuoka/apply-committee-ai-content.ts`
- 機械検査: `packages/seed/fukuoka/check-committee-ai-patch.py`（指名だけ・言いかけだけの判定は表示側 `normalize-speeches.ts` の `NAME_CALL_RE`・`CUT_OFF_FRAGMENT_RE` と同じ。表示側を変えたらこちらも揃える）
- 表示ロジック: `web/src/features/committee-minutes/`（正規化・チャット表示・議題分割）

## 既知の注意点

- 発言者名が「◯堀\n大助委員」のように改行で分断された過去データは、表示側（`normalize-speeches.ts`）で修復される。パッチ生成時は文脈から正しい発言者（この例では堀大助委員＝委員）として扱うこと
- 予算特別委員会の部局別審査日は議題が「◯款…の審査」1件のみ。質疑が多いので、simpleTextは1問1答の対応関係が崩れないよう順に処理する
- 議題ゼロの会議（正副委員長互選など）は `topicSummaries: []` とし、`meetingSummary` に手続き内容を1文で書く
