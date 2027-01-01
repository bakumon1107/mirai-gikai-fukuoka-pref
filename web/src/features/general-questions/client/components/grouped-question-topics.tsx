"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useOpenOnHash } from "@/hooks/use-open-on-hash";
import { questionGroupAnchor } from "../../shared/utils/build-question-toc";
import type { QuestionTopicGroup } from "../../shared/utils/group-question-topics";
import { QuestionChatView } from "./question-chat-view";

interface GroupedQuestionTopicsProps {
  groups: QuestionTopicGroup[];
}

/** 項目の多い質問（代表質問）を分野ごとの折りたたみで表示する */
export function GroupedQuestionTopics({ groups }: GroupedQuestionTopicsProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-mirai-text-secondary">
        分野を選ぶと、質問と答弁の要約が開きます。
      </p>
      {groups.map((group, i) => (
        <QuestionGroup
          key={group.label}
          id={questionGroupAnchor(i)}
          group={group}
        />
      ))}
    </div>
  );
}

function QuestionGroup({
  id,
  group,
}: {
  id: string;
  group: QuestionTopicGroup;
}) {
  const [isOpen, setIsOpen] = useOpenOnHash(id);

  return (
    <Collapsible
      id={id}
      open={isOpen}
      onOpenChange={setIsOpen}
      className="scroll-mt-28 rounded-xl border border-border bg-card"
    >
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className="group h-auto w-full justify-between gap-3 whitespace-normal px-4 py-3 text-left"
        >
          <span className="flex min-w-0 flex-col gap-1">
            <span className="font-bold text-mirai-text">
              {group.label}（{group.topics.length}件）
            </span>
            <span className="text-xs font-normal leading-relaxed text-mirai-text-secondary">
              {group.topics.map((t) => t.title).join(" / ")}
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-mirai-text-muted transition-transform group-data-[state=open]:rotate-180" />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="border-t border-border px-4 py-5">
        <QuestionChatView topics={group.topics} />
      </CollapsibleContent>
    </Collapsible>
  );
}
