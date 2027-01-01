import "server-only";
import { ArrowLeft, CalendarDays, ExternalLink, Users } from "lucide-react";
import Link from "next/link";
import { PageToc, SidebarLayout } from "@/components/layouts/sidebar-layout";
import type { CommitteeMeetingDetail } from "../../shared/types";
import { getCommitteeTypeLabel } from "../../shared/utils/committee-type";
import { formatJapaneseDate } from "../../shared/utils/format-japanese-date";
import { ExchangeList } from "./exchange-list";

type Props = {
  meeting: CommitteeMeetingDetail;
};

export function MeetingDetailView({ meeting }: Props) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Link
          href={`/committees/${meeting.committeeSlug}`}
          className="inline-flex items-center gap-1 text-sm text-mirai-text-muted hover:text-mirai-text"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {meeting.committeeName}の一覧へ戻る
        </Link>
        <div className="rounded-2xl bg-gradient-to-br from-mirai-gradient-start to-mirai-gradient-end px-6 py-6 flex flex-col gap-2">
          <span className="text-xs font-medium text-primary-accent bg-white/70 rounded-full px-3 py-1 w-fit">
            {getCommitteeTypeLabel(meeting.committeeSlug)}
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-mirai-text leading-snug">
            {meeting.committeeName}
          </h1>
          <p className="flex items-center gap-1.5 text-sm text-mirai-text-secondary">
            <CalendarDays className="w-4 h-4" />
            {formatJapaneseDate(meeting.meetingDate)} 開催
          </p>
          {meeting.summary && (
            <p className="mt-1 text-sm text-mirai-text-secondary leading-relaxed">
              {meeting.summary}
            </p>
          )}
        </div>
      </div>

      {meeting.topics.length === 0 ? (
        <div className="rounded-2xl border border-mirai-border bg-white p-5">
          <p className="text-sm text-mirai-text-secondary leading-relaxed">
            この会議では、委員長の選出など会議を運営するための手続きが行われました。くわしい内容は公式の議事録をご覧ください。
          </p>
        </div>
      ) : (
        <SidebarLayout
          sidebar={
            meeting.topics.length > 1 && (
              <PageToc
                title="この日の議題"
                items={meeting.topics.map((topic) => ({
                  id: `topic-${topic.topicOrder}`,
                  label: `${topic.topicOrder}. ${topic.title}`,
                  note:
                    topic.exchanges.length > 0
                      ? `質疑${topic.exchanges.length}件`
                      : undefined,
                }))}
              />
            )
          }
        >
          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-mirai-text">
              この日に話し合われた議題
            </h2>
            <ol className="flex flex-col gap-4">
              {meeting.topics.map((topic) => (
                <li
                  key={topic.id}
                  id={`topic-${topic.topicOrder}`}
                  className="scroll-mt-28 rounded-2xl border-l-4 border-primary bg-white shadow-sm px-5 py-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-full bg-mirai-gradient-start text-primary-accent text-xs font-bold flex items-center justify-center">
                      {topic.topicOrder}
                    </span>
                    <h3 className="font-bold text-mirai-text leading-relaxed">
                      {topic.title}
                    </h3>
                  </div>
                  {topic.summary && (
                    <p className="mt-2 sm:pl-9 text-sm text-mirai-text-secondary leading-relaxed">
                      {topic.summary}
                    </p>
                  )}
                  {topic.exchanges.length > 0 && (
                    <div className="mt-4 sm:pl-9">
                      <ExchangeList exchanges={topic.exchanges} />
                    </div>
                  )}
                  {topic.speakers.length > 0 && (
                    <div className="mt-3 sm:pl-9 flex items-start gap-1.5">
                      <Users className="mt-1 w-3.5 h-3.5 shrink-0 text-mirai-text-muted" />
                      <div className="flex flex-wrap gap-1.5">
                        {topic.speakers.map((s) => (
                          <span
                            key={s.label}
                            className="rounded-full bg-mirai-surface-grouped px-2.5 py-0.5 text-xs text-mirai-text-secondary"
                          >
                            {s.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </SidebarLayout>
      )}

      <div className="rounded-2xl border border-mirai-border bg-white p-5">
        <a
          href={meeting.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-bold text-primary-accent hover:underline"
        >
          <ExternalLink className="w-4 h-4" />
          公式の議事録を見る
        </a>
        <p className="mt-2 text-xs text-mirai-text-muted">
          このページは議事録をもとにした要約です。発言の全文は、福岡県議会の会議録検索システムで確認できます。
        </p>
      </div>
    </div>
  );
}
