"use client";

import {
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock,
  FileWarning,
  Landmark,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { HyakujoOverviewConfig } from "../../shared/types";

interface HyakujoOverviewBoxProps {
  overview: HyakujoOverviewConfig;
}

export function HyakujoOverviewBox({ overview }: HyakujoOverviewBoxProps) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-2xl border border-pref-pill-bg bg-white shadow-xs"
    >
      <CollapsibleTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className="flex h-auto w-full items-center justify-between gap-3 whitespace-normal rounded-2xl px-4 py-3.5 text-left font-bold leading-snug text-mirai-text hover:bg-pref-surface-tint sm:px-5 sm:py-4"
        >
          <span className="flex min-w-0 items-center gap-2 text-sm sm:text-base">
            <CircleHelp className="size-5 shrink-0 text-pref-accent" />
            <span>そもそも、この百条委員会は何を調べているの？</span>
          </span>
          <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-pref-accent">
            <span>{open ? "閉じる" : "開く"}</span>
            {open ? (
              <ChevronUp className="size-4" />
            ) : (
              <ChevronDown className="size-4" />
            )}
          </span>
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="border-t border-pref-divider px-5 pb-5 pt-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-rose-800">
              <Landmark className="size-4 shrink-0 text-rose-600" />
              <span>調査テーマ① 金銭授受疑惑</span>
            </div>
            <p className="text-xs leading-relaxed text-mirai-text-secondary sm:text-sm">
              {overview.theme1Description}
            </p>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-indigo-800">
              <FileWarning className="size-4 shrink-0 text-indigo-600" />
              <span>調査テーマ② 海外視察・公文書改ざん</span>
            </div>
            <p className="text-xs leading-relaxed text-mirai-text-secondary sm:text-sm">
              {overview.theme2Description}
            </p>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-teal-800">
              <Clock className="size-4 shrink-0 text-teal-600" />
              <span>いまの進み具合</span>
            </div>
            <p className="text-xs leading-relaxed text-mirai-text-secondary sm:text-sm">
              {overview.currentProgress}
            </p>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
