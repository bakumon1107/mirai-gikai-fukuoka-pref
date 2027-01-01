import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { WideContainer } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import type { GeneralQuestion } from "../../shared/types";
import type { QuestionsView } from "../../shared/utils/group-questions-by-member";
import { SessionMembersView } from "./session-members-view";
import { SessionTopicsView } from "./session-topics-view";

const VIEWS: { value: QuestionsView; label: string; query: string }[] = [
  { value: "topics", label: "テーマ別", query: "" },
  { value: "members", label: "議員別", query: "?view=members" },
];

interface SessionQuestionsPageProps {
  sessionName: string;
  sessionSlug: string;
  questions: GeneralQuestion[];
  view: QuestionsView;
}

/** 定例会ごとの代表質問・一般質問の一覧（テーマ別／議員別） */
export function SessionQuestionsPage({
  sessionName,
  sessionSlug,
  questions,
  view,
}: SessionQuestionsPageProps) {
  return (
    <WideContainer className="py-8">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-mirai-text-secondary hover:text-mirai-text"
      >
        <ChevronLeft className="size-4" />
        トップに戻る
      </Link>
      <h1 className="text-2xl font-bold text-mirai-text">
        {sessionName}の代表質問・一般質問
      </h1>
      <p className="mt-2 text-sm text-mirai-text-secondary">
        議員が問い、県が答えた。あなたの暮らしに関わる取り組みを、テーマや議員ごとに見られます。
      </p>

      {questions.length > 0 && (
        <nav aria-label="表示の切り替え" className="mt-5 flex gap-2">
          {VIEWS.map(({ value, label, query }) => (
            <Button
              key={value}
              asChild
              size="sm"
              variant={value === view ? "default" : "outline"}
            >
              <Link
                href={`/sessions/${sessionSlug}/questions${query}`}
                aria-current={value === view ? "true" : undefined}
                scroll={false}
              >
                {label}
              </Link>
            </Button>
          ))}
        </nav>
      )}

      <div className="mt-8">
        {view === "members" && questions.length > 0 ? (
          <SessionMembersView questions={questions} />
        ) : (
          <SessionTopicsView questions={questions} />
        )}
      </div>
    </WideContainer>
  );
}
