import "server-only";
import { ArrowLeft, ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  PageToc,
  SidebarLayout,
  type TocItem,
} from "@/components/layouts/sidebar-layout";
import { ExchangeList } from "@/features/committee-minutes/client/components/exchange-list";
import { formatJapaneseDate } from "@/features/committee-minutes/shared/utils/format-japanese-date";
import { questionTypeLabel } from "@/features/general-questions/shared/utils/question-type-label";
import { MEMBERS_AS_OF } from "../../shared/data/members";
import type { Member, MemberMeeting, MemberQuestion } from "../../shared/types";

/** 質問カードに出す項目の数。代表質問は30項目を超えるため絞る */
const MAX_TOPICS = 6;

type Props = {
  member: Member;
  questions: MemberQuestion[];
  meetings: MemberMeeting[];
};

const meetingAnchor = (documentId: number) => `meeting-${documentId}`;

export function MemberDetailView({ member, questions, meetings }: Props) {
  const exchangeCount = meetings
    .flatMap((m) => m.topics)
    .reduce((sum, topic) => sum + topic.exchanges.length, 0);

  const tocItems: TocItem[] = [
    { id: "questions", label: "本会議での質問", note: `${questions.length}回` },
    ...meetings.map((m) => ({
      id: meetingAnchor(m.documentId),
      label: m.committeeName,
      note: formatJapaneseDate(m.meetingDate),
    })),
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Link
          href="/members"
          className="inline-flex items-center gap-1 text-sm text-mirai-text-muted hover:text-mirai-text"
        >
          <ArrowLeft className="size-3.5" />
          議員一覧へ戻る
        </Link>
        <MemberHeader member={member} />
      </div>

      <SidebarLayout
        sidebar={
          meetings.length > 0 && <PageToc title="目次" items={tocItems} />
        }
      >
        <div className="flex flex-col gap-10">
          <section id="questions" className="scroll-mt-28">
            <h2 className="mb-4 text-lg font-bold text-mirai-text">
              本会議での質問
              <Count>{questions.length}回</Count>
            </h2>
            {questions.length === 0 ? (
              <EmptyNote>掲載している質問はありません。</EmptyNote>
            ) : (
              <ul className="flex flex-col gap-3">
                {questions.map((question) => (
                  <li key={question.id}>
                    <QuestionCard question={question} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="mb-4 text-lg font-bold text-mirai-text">
              委員会での質疑
              <Count>{exchangeCount}件</Count>
            </h2>
            {meetings.length === 0 ? (
              <EmptyNote>掲載している質疑はありません。</EmptyNote>
            ) : (
              <ul className="flex flex-col gap-4">
                {meetings.map((meeting) => (
                  <li
                    key={meeting.documentId}
                    id={meetingAnchor(meeting.documentId)}
                    className="scroll-mt-28 rounded-2xl border border-mirai-border bg-white p-5"
                  >
                    <MeetingExchanges meeting={meeting} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </SidebarLayout>

      <p className="text-xs leading-relaxed text-mirai-text-muted">
        プロフィールは、福岡県議会公式ホームページ（{MEMBERS_AS_OF}
        現在）をもとにしています。質問と質疑は議事録をもとにした要約で、このサイトに掲載しているものだけを載せています。議長や委員長などの役職によって、質問する機会の数は異なります。
      </p>
    </div>
  );
}

function MemberHeader({ member }: { member: Member }) {
  const profile = [
    { label: "会派", value: member.party },
    { label: "選挙区", value: member.district },
    {
      label: "当選回数",
      value: member.termCount === null ? null : `${member.termCount}回`,
    },
    { label: "委員会・役職", value: member.committees.join("、") },
  ].filter((row) => row.value);

  return (
    <header className="flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-mirai-gradient-start to-mirai-gradient-end px-6 py-6">
      <div>
        <p className="text-xs text-mirai-text-secondary">{member.nameKana}</p>
        <h1 className="text-2xl font-bold text-mirai-text">
          {member.name} 議員
        </h1>
      </div>
      <dl className="flex flex-col gap-1.5 text-sm">
        {profile.map((row) => (
          <div key={row.label} className="flex gap-3">
            <dt className="w-24 shrink-0 text-mirai-text-secondary">
              {row.label}
            </dt>
            <dd className="text-mirai-text">{row.value}</dd>
          </div>
        ))}
      </dl>
      <a
        href={member.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary-accent hover:underline"
      >
        県議会の公式プロフィール
        <ExternalLink className="size-3.5" />
      </a>
    </header>
  );
}

function QuestionCard({ question }: { question: MemberQuestion }) {
  const rest = question.topicTitles.length - MAX_TOPICS;
  return (
    <Link
      href={`/questions/${question.id}`}
      className="group flex flex-col gap-2 rounded-2xl border border-mirai-border bg-white p-5 transition-all hover:border-primary/50 hover:shadow-md"
    >
      <p className="text-xs text-mirai-text-secondary">
        {[question.sessionName, questionTypeLabel(question.questionType)]
          .filter(Boolean)
          .join("　｜　")}
      </p>
      <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-mirai-text">
        {question.topicTitles.slice(0, MAX_TOPICS).map((title, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: 並びは固定で、同じ項目名が重なることがある
          <li key={`${title}-${i}`}>{title}</li>
        ))}
      </ul>
      {rest > 0 && (
        <p className="pl-4 text-xs text-mirai-text-secondary">ほか{rest}項目</p>
      )}
      <span className="inline-flex items-center gap-1 text-xs font-medium text-primary-accent group-hover:underline">
        質問と答弁の要約を見る
        <ChevronRight className="size-3.5" />
      </span>
    </Link>
  );
}

function MeetingExchanges({ meeting }: { meeting: MemberMeeting }) {
  const href = `/committees/${meeting.committeeSlug}/${meeting.documentId}`;
  return (
    <div className="flex flex-col gap-5">
      <h3 className="font-bold text-mirai-text">
        {meeting.committeeName}
        <span className="ml-2 text-xs font-normal text-mirai-text-secondary">
          {formatJapaneseDate(meeting.meetingDate)}
        </span>
      </h3>
      {meeting.topics.map((topic) => (
        <div key={topic.topicOrder} className="flex flex-col gap-3">
          <Link
            href={`${href}#topic-${topic.topicOrder}`}
            className="group inline-flex items-start gap-1 text-sm font-bold text-mirai-text hover:text-primary-accent"
          >
            {topic.title}
            <ChevronRight className="mt-0.5 size-4 shrink-0 text-mirai-text-muted" />
          </Link>
          <ExchangeList exchanges={topic.exchanges} />
        </div>
      ))}
    </div>
  );
}

function Count({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-2 text-sm font-normal text-mirai-text-secondary">
      {children}
    </span>
  );
}

function EmptyNote({ children }: { children: string }) {
  return (
    <p className="rounded-2xl border border-mirai-border bg-white p-5 text-sm text-mirai-text-secondary">
      {children}
    </p>
  );
}
