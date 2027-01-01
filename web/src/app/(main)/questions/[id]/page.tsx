import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layouts/container";
import { PageToc, SidebarLayout } from "@/components/layouts/sidebar-layout";
import { siteConfig } from "@/config/site.config";
import { getCouncilSessionById } from "@/features/council-sessions/server/loaders/get-council-session-by-id";
import { GroupedQuestionTopics } from "@/features/general-questions/client/components/grouped-question-topics";
import { QuestionChatView } from "@/features/general-questions/client/components/question-chat-view";
import { getGeneralQuestionById } from "@/features/general-questions/server/loaders/get-general-question-by-id";
import { buildQuestionToc } from "@/features/general-questions/shared/utils/build-question-toc";
import {
  groupQuestionTopics,
  shouldGroupTopics,
} from "@/features/general-questions/shared/utils/group-question-topics";
import { questionTypeLabel } from "@/features/general-questions/shared/utils/question-type-label";
import { MEMBERS } from "@/features/members/shared/data/members";
import { buildMemberSlugs } from "@/features/members/shared/utils/member-utils";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const question = await getGeneralQuestionById(id);

  if (!question) {
    return { title: "質問が見つかりません" };
  }

  return {
    title: `${question.questioner_name} 議員の${questionTypeLabel(
      question.question_type
    )} | ${siteConfig.siteName}`,
    description: question.summary ?? undefined,
  };
}

export default async function GeneralQuestionDetailPage({ params }: Props) {
  const { id } = await params;
  const question = await getGeneralQuestionById(id);

  if (!question) {
    notFound();
  }

  const session = question
    ? await getCouncilSessionById(question.council_session_id)
    : null;

  const backHref = session
    ? `/sessions/${session.slug}/questions`
    : "/questions";

  const typeLabel = questionTypeLabel(question.question_type);
  const toc = buildQuestionToc(question.topics);
  const memberSlug = buildMemberSlugs(MEMBERS, [question.questioner_name])[
    question.questioner_name
  ];

  return (
    <Container wide className="py-8">
      <div className="mb-4">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1 text-sm text-mirai-text-secondary hover:text-mirai-text"
        >
          <ChevronLeft className="w-4 h-4" />
          質問の一覧に戻る
        </Link>
      </div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-mirai-text">
          {question.questioner_name} 議員
        </h1>
        <p className="mt-1 text-sm text-mirai-text-secondary">
          {question.questioner_party && (
            <span>{question.questioner_party}　｜　</span>
          )}
          {typeLabel}　｜　第{question.session_day}日
        </p>
        {memberSlug && (
          <Link
            href={`/members/${memberSlug}`}
            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-accent hover:underline"
          >
            この議員のほかの質問・質疑を見る
            <ChevronRight className="size-4" />
          </Link>
        )}
      </div>

      {question.summary && (
        <p className="mb-6 max-w-[800px] text-mirai-text leading-relaxed">
          {question.summary}
        </p>
      )}

      <SidebarLayout
        sidebar={toc.length > 0 && <PageToc title="質問した項目" items={toc} />}
      >
        {shouldGroupTopics(question.topics) ? (
          <GroupedQuestionTopics
            groups={groupQuestionTopics(question.topics)}
          />
        ) : (
          <QuestionChatView topics={question.topics} withAnchors />
        )}
      </SidebarLayout>

      {question.source_url && (
        <div className="mt-8 pt-6 border-t border-border">
          <Link
            href={question.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            公式の議事録を見る
          </Link>
          <p className="mt-2 text-xs text-mirai-text-muted">
            このページは議事録をもとにした要約です。発言の全文は、福岡県議会の会議録検索システムで確認できます。
          </p>
        </div>
      )}
    </Container>
  );
}
