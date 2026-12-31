-- committee_meeting_topics に主な質疑（問答の要約）を追加
--
-- 背景:
-- 委員会のやり取りは発言ごとの言い換え（committee_meetings.speeches[].simpleText）で
-- 出していたが、原文の約6割の分量があり要約になっていなかった。
-- 議題ごとに主な質疑を数組の問答へまとめ、くわしい内容は公式の議事録を参照してもらう。
--
-- 形: [{"question": "...", "answer": "..." | null}]
--   answer が null のものは、答弁を伴わない意見・要望

alter table committee_meeting_topics
  add column exchanges jsonb not null default '[]'::jsonb
  check (jsonb_typeof(exchanges) = 'array');

comment on column committee_meeting_topics.exchanges is
  '主な質疑の要約 [{question, answer}]。answer が null のものは意見・要望。AI生成・確認後に格納';
