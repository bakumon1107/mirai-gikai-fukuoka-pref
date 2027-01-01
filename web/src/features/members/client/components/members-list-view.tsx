"use client";

import { ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Member, MemberActivityCount } from "../../shared/types";
import { filterMembers, listByCount } from "../../shared/utils/member-utils";

type MemberWithCount = Member & { activity: MemberActivityCount };

type Props = {
  members: MemberWithCount[];
};

/** 議員一覧。会派・選挙区・キーワードで絞り込む */
export function MembersListView({ members }: Props) {
  const [keyword, setKeyword] = useState("");
  const [party, setParty] = useState<string | null>(null);
  const [district, setDistrict] = useState<string | null>(null);

  const visibleMembers = filterMembers(members, { keyword, party, district });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-mirai-border bg-white p-4 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-mirai-text-muted" />
          <Input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="氏名・ふりがな・委員会などで探す"
            aria-label="議員を探す"
            className="rounded-full pl-9 text-sm"
          />
        </div>
        <FilterSelect
          label="会派"
          options={listByCount(members.map((m) => m.party))}
          selected={party}
          onSelect={setParty}
        />
        <FilterSelect
          label="選挙区"
          options={listByCount(members.map((m) => m.district))}
          selected={district}
          onSelect={setDistrict}
        />
      </div>

      <p className="text-sm text-mirai-text-secondary" aria-live="polite">
        {visibleMembers.length}人
      </p>

      {visibleMembers.length === 0 ? (
        <p className="rounded-2xl border border-mirai-border bg-white p-6 text-center text-sm text-mirai-text-secondary">
          条件に合う議員が見つかりませんでした。
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 pc:grid-cols-3">
          {visibleMembers.map((member) => (
            <li key={member.slug}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MemberCard({ member }: { member: MemberWithCount }) {
  const { questions, exchanges } = member.activity;
  return (
    <Link
      href={`/members/${member.slug}`}
      className="group flex h-full flex-col gap-2 rounded-2xl border border-mirai-border bg-white p-5 transition-all hover:border-primary/50 hover:shadow-md"
    >
      <div>
        <p className="text-xs text-mirai-text-muted">{member.nameKana}</p>
        <p className="text-base font-bold text-mirai-text">{member.name}</p>
      </div>
      <p className="text-xs leading-relaxed text-mirai-text-secondary">
        {[member.party, member.district].filter(Boolean).join("　｜　")}
      </p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-1 text-xs text-mirai-text-secondary">
        <span>
          本会議の質問 {questions}回・委員会の質疑 {exchanges}件
        </span>
        <ChevronRight className="size-4 shrink-0 text-mirai-text-muted transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

function FilterSelect({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  // 選択肢が多いので、選んでいるもの以外は畳んでおく
  const shown = isExpanded
    ? options
    : options.filter((o, i) => i < 5 || o === selected);

  return (
    <fieldset>
      <legend className="mb-2 text-xs font-bold text-mirai-text-secondary">
        {label}
      </legend>
      <div className="flex flex-wrap gap-1.5">
        <Chip isSelected={selected === null} onClick={() => onSelect(null)}>
          すべて
        </Chip>
        {shown.map((option) => (
          <Chip
            key={option}
            isSelected={selected === option}
            onClick={() => onSelect(option)}
          >
            {option}
          </Chip>
        ))}
        {options.length > 5 && (
          <Button
            type="button"
            variant="link"
            size="sm"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((v) => !v)}
            className="h-8 px-2 text-xs text-primary-accent"
          >
            {isExpanded ? "閉じる" : `ほか${options.length - shown.length}件`}
          </Button>
        )}
      </div>
    </fieldset>
  );
}

function Chip({
  isSelected,
  onClick,
  children,
}: {
  isSelected: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-pressed={isSelected}
      onClick={onClick}
      className={cn(
        "h-8 rounded-full px-3 text-xs font-medium",
        isSelected
          ? "bg-mirai-gradient-start text-primary-accent hover:bg-mirai-gradient-start"
          : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-mirai-surface-muted"
      )}
    >
      {children}
    </Button>
  );
}
