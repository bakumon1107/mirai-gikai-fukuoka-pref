"use client";

import { Users } from "lucide-react";
import { useState } from "react";
import { PageToc, SidebarLayout } from "@/components/layouts/sidebar-layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CommitteeTopicWithExchanges } from "../../shared/types";
import {
  countQuestioners,
  filterTopicsByQuestioner,
} from "../../shared/utils/filter-topics-by-questioner";
import { ExchangeList } from "./exchange-list";

type Props = {
  topics: CommitteeTopicWithExchanges[];
  /** 氏名 → 議員ページのスラッグ */
  memberSlugs: Record<string, string>;
};

/** 会議の議題と主な質疑。質問した議員が2人以上いれば、議員で絞り込める */
export function MeetingTopics({ topics, memberSlugs }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const questioners = countQuestioners(topics);
  const visibleTopics = filterTopicsByQuestioner(topics, selected);

  return (
    <SidebarLayout
      sidebar={
        topics.length > 1 && (
          <PageToc
            title={selected ? `${selected} 議員の議題` : "この日の議題"}
            items={visibleTopics.map((topic) => ({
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
        {questioners.length > 1 && (
          <fieldset className="rounded-2xl border border-mirai-border bg-white px-4 py-3">
            <legend className="sr-only">質問した議員で絞り込む</legend>
            <p
              aria-hidden
              className="mb-2 text-xs font-bold text-mirai-text-secondary"
            >
              質問した議員で絞り込む
            </p>
            <div className="flex flex-wrap gap-1.5">
              <FilterChip
                label="すべて"
                isSelected={selected === null}
                onSelect={() => setSelected(null)}
              />
              {questioners.map(({ name, count }) => (
                <FilterChip
                  key={name}
                  label={`${name}（${count}）`}
                  isSelected={selected === name}
                  onSelect={() => setSelected(name)}
                />
              ))}
            </div>
          </fieldset>
        )}
        <ol className="flex flex-col gap-4">
          {visibleTopics.map((topic) => (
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
                  <ExchangeList
                    exchanges={topic.exchanges}
                    memberSlugs={memberSlugs}
                  />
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
  );
}

function FilterChip({
  label,
  isSelected,
  onSelect,
}: {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={cn(
        "h-8 rounded-full px-3 text-xs font-medium",
        isSelected
          ? "bg-mirai-gradient-start text-primary-accent hover:bg-mirai-gradient-start"
          : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-mirai-surface-muted"
      )}
    >
      {label}
    </Button>
  );
}
