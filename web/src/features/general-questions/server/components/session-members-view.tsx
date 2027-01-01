import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MEMBERS } from "@/features/members/shared/data/members";
import { buildMemberSlugs } from "@/features/members/shared/utils/member-utils";
import type { GeneralQuestion } from "../../shared/types";
import {
  groupQuestionsByMember,
  type MemberQuestions,
} from "../../shared/utils/group-questions-by-member";
import { questionMetaLabel } from "../../shared/utils/question-type-label";

/** カードに出す項目の数。代表質問は30項目を超えるため絞る */
const MAX_TOPICS = 4;

function MemberCard({ member }: { member: MemberQuestions }) {
  const slug = buildMemberSlugs(MEMBERS, [member.name])[member.name];
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card">
      <h3 className="px-4 pt-4 font-bold text-mirai-text">
        {slug ? (
          <Link
            href={`/members/${slug}`}
            className="underline decoration-dotted underline-offset-4 hover:text-primary-accent"
          >
            {member.name}議員
          </Link>
        ) : (
          `${member.name}議員`
        )}
      </h3>
      <div className="flex flex-1 flex-col divide-y divide-border">
        {member.questions.map((question) => {
          const rest = question.topics.length - MAX_TOPICS;
          return (
            <Link
              key={question.id}
              href={`/questions/${question.id}`}
              className="group flex flex-1 flex-col px-4 pt-2 pb-3"
            >
              <p className="text-xs text-mirai-text-muted">
                {questionMetaLabel(
                  question.question_type,
                  question.session_day,
                  question.question_order
                )}
              </p>
              <ul className="mt-2 flex-1 list-disc space-y-1 pl-4 text-sm leading-relaxed text-mirai-text">
                {question.topics.slice(0, MAX_TOPICS).map((topic, i) => (
                  <li key={`${topic.title}-${i}`}>{topic.title}</li>
                ))}
              </ul>
              {rest > 0 && (
                <p className="mt-1 pl-4 text-xs text-mirai-text-secondary">
                  ほか{rest}項目
                </p>
              )}
              <span className="mt-3 inline-flex items-center justify-end gap-1 text-xs font-medium text-primary-accent group-hover:underline">
                質疑の詳細
                <ArrowRight className="size-3" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

interface SessionMembersViewProps {
  questions: GeneralQuestion[];
}

/** 代表質問・一般質問の議員別表示（会派ごとに区切る） */
export function SessionMembersView({ questions }: SessionMembersViewProps) {
  return (
    <div className="flex flex-col gap-10">
      {groupQuestionsByMember(questions).map(({ party, members }) => (
        <section key={party}>
          <h2 className="mb-4 font-bold text-mirai-text">
            {party}
            <span className="ml-2 text-sm font-normal text-mirai-text-secondary">
              {members.length}人
            </span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 pc:grid-cols-3">
            {members.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
