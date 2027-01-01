import "server-only";
import { ArrowLeft, CalendarDays, ExternalLink } from "lucide-react";
import Link from "next/link";
import { MEMBERS } from "@/features/members/shared/data/members";
import { buildMemberSlugs } from "@/features/members/shared/utils/member-utils";
import { MeetingTopics } from "../../client/components/meeting-topics";
import type { CommitteeMeetingDetail } from "../../shared/types";
import { getCommitteeTypeLabel } from "../../shared/utils/committee-type";
import { countQuestioners } from "../../shared/utils/filter-topics-by-questioner";
import { formatJapaneseDate } from "../../shared/utils/format-japanese-date";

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
        <MeetingTopics
          topics={meeting.topics}
          memberSlugs={buildMemberSlugs(
            MEMBERS,
            countQuestioners(meeting.topics).map((q) => q.name)
          )}
        />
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
