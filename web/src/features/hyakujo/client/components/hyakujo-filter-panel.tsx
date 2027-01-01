"use client";

import {
  ChevronDown,
  ChevronUp,
  ListFilter,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { HyakujoTopic } from "../../shared/types";
import type { HyakujoExchangeFilter } from "../../shared/utils/filter-exchanges";

interface HyakujoFilterPanelProps {
  filter: HyakujoExchangeFilter;
  onChange: (changes: Partial<HyakujoExchangeFilter>) => void;
  onReset: () => void;
  isActive: boolean;
  witnesses: readonly string[];
  questioners: readonly string[];
  topics: readonly HyakujoTopic[];
  matchedCount: number;
  totalCount: number;
}

/** やり取りの検索と絞り込み。スマホ幅では場所を取るため、選択肢を折りたたんでおく */
export function HyakujoFilterPanel({
  filter,
  onChange,
  onReset,
  isActive,
  witnesses,
  questioners,
  topics,
  matchedCount,
  totalCount,
}: HyakujoFilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      aria-label="やり取りの絞り込みと検索"
      className="rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mirai-text-muted" />
          <Input
            type="search"
            value={filter.keyword}
            onChange={(e) => onChange({ keyword: e.target.value })}
            placeholder="見出し・要点・証人名で検索"
            aria-label="やり取りをキーワード検索（見出し・要点・証人名・原文など）"
            className="rounded-full bg-pref-surface-sub pl-9 pr-9 text-sm"
          />
          {filter.keyword && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onChange({ keyword: "" })}
              aria-label="検索キーワードをクリア"
              className="absolute right-1 top-1/2 size-7 -translate-y-1/2 rounded-full text-mirai-text-muted hover:text-mirai-text"
            >
              <X className="size-3.5" />
            </Button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <span className="text-xs font-bold text-pref-accent-deep">
            該当 {matchedCount}件 / 全 {totalCount}件
          </span>
          {isActive && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-7 rounded-full px-2.5 text-xs text-mirai-text-subtle hover:bg-pref-surface-tint hover:text-pref-accent-deep"
            >
              <RotateCcw className="size-3" />
              <span>リセット</span>
            </Button>
          )}
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="hyakujo-filter-options"
        className="mt-3 h-auto w-full whitespace-normal rounded-full border-pref-accent/40 py-2.5 text-sm font-bold text-pref-accent-deep pc:hidden"
      >
        <ListFilter className="size-4" />
        証人・質問者・テーマで絞り込む
        {isOpen ? (
          <ChevronUp className="size-4" />
        ) : (
          <ChevronDown className="size-4" />
        )}
      </Button>

      <div
        id="hyakujo-filter-options"
        className={cn("mt-4 space-y-3 pc:block", !isOpen && "hidden")}
      >
        {witnesses.length > 0 && (
          <ChipGroup
            title="証人・対象者で絞り込む"
            allLabel="全員を表示"
            options={witnesses}
            selected={filter.witness}
            onSelect={(witness) => onChange({ witness })}
          />
        )}
        {questioners.length > 1 && (
          <ChipGroup
            title="質問者（委員）で絞り込む"
            allLabel="すべて"
            options={questioners}
            selected={filter.questioner}
            onSelect={(questioner) => onChange({ questioner })}
          />
        )}
        {topics.length > 1 && (
          <ChipGroup
            title="調査テーマで絞り込む"
            allLabel="すべて"
            options={topics}
            selected={filter.topic}
            onSelect={(topic) => onChange({ topic })}
          />
        )}
      </div>
    </section>
  );
}

interface ChipGroupProps<T extends string> {
  title: string;
  allLabel: string;
  options: readonly T[];
  selected: T | "all";
  onSelect: (value: T | "all") => void;
}

function ChipGroup<T extends string>({
  title,
  allLabel,
  options,
  selected,
  onSelect,
}: ChipGroupProps<T>) {
  const choices: { value: T | "all"; label: string }[] = [
    { value: "all", label: allLabel },
    ...options.map((option) => ({ value: option, label: option })),
  ];

  return (
    <div>
      <p className="mb-2 text-xs font-bold text-mirai-text-subtle">{title}</p>
      <div className="flex flex-wrap gap-1.5">
        {choices.map(({ value, label }) => (
          <Button
            key={value}
            type="button"
            variant="ghost"
            size="sm"
            aria-pressed={selected === value}
            onClick={() => onSelect(value)}
            className={cn(
              "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
              selected === value
                ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
            )}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
