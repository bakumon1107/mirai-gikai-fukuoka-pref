"use client";

import {
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Info,
  Mic,
  Play,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type {
  HyakujoInterview,
  HyakujoInterviewPointTag,
} from "../../shared/types";
import { parseTimestamp } from "../../shared/utils/build-exchanges";
import { buildYouTubeTimestampUrl } from "../../shared/utils/build-youtube-url";

const POINT_TAGS: Record<
  HyakujoInterviewPointTag,
  { label: string; className: string }
> = {
  new: {
    label: "尋問では出ていない話",
    className: "bg-pref-pill-bg text-pref-pill-text",
  },
  conflict: {
    label: "ほかの証言・説明と食い違い",
    className: "bg-pref-coral-bg text-pref-coral-text",
  },
};

interface HyakujoInterviewsProps {
  interviews: readonly HyakujoInterview[];
}

/** 尋問後の取材・会見。宣誓証言と混同されないよう、やり取りカードとは分けて表示する */
export function HyakujoInterviews({ interviews }: HyakujoInterviewsProps) {
  if (interviews.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="hyakujo-interviews-heading"
      className="rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs sm:p-6"
    >
      <h2
        id="hyakujo-interviews-heading"
        className="flex items-center gap-2 font-rounded text-base font-bold text-mirai-text sm:text-lg"
      >
        <Mic className="size-5 shrink-0 text-pref-accent" />
        <span>尋問後の取材・会見（{interviews.length}名）</span>
      </h2>
      <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-pref-coral-tint px-3 py-2 text-xs leading-relaxed text-pref-coral-text">
        <Info className="mt-0.5 size-3.5 shrink-0" />
        <span>
          委員会の外での発言で、宣誓証言ではありません。内容は各氏の説明や見方で、事実と確認されたものではありません。
        </span>
      </p>

      <div className="mt-4 space-y-3">
        {interviews.map((interview) => (
          <InterviewItem key={interview.id} interview={interview} />
        ))}
      </div>
    </section>
  );
}

function InterviewItem({ interview }: { interview: HyakujoInterview }) {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-xl border border-pref-divider bg-pref-surface-sub"
    >
      <div className="px-4 pt-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mirai-text-subtle">
          <span className="text-sm font-bold text-pref-accent-deep">
            {interview.speaker}
          </span>
          {interview.role && <span>{interview.role}</span>}
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            動画：{interview.duration}
          </span>
        </div>
        <h3 className="mt-1.5 break-words text-sm font-bold leading-relaxed text-mirai-text">
          {interview.headline}
        </h3>
      </div>

      <CollapsibleTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          aria-label={`${interview.speaker}の取材の要点${interview.points.length}件を${open ? "閉じる" : "見る"}`}
          className="mt-1 flex h-auto w-full items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-pref-accent-deep hover:bg-pref-surface-tint"
        >
          <span>要点{interview.points.length}件と動画</span>
          <span className="flex shrink-0 items-center gap-1 font-medium">
            <span>{open ? "閉じる" : "見る"}</span>
            {open ? (
              <ChevronUp className="size-4" />
            ) : (
              <ChevronDown className="size-4" />
            )}
          </span>
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent className="border-t border-pref-divider px-4 py-3">
        <ul className="space-y-3">
          {interview.points.map((point) => {
            const url = buildYouTubeTimestampUrl(
              interview.videoUrl,
              parseTimestamp(point.at)
            );
            const tag = point.tag ? POINT_TAGS[point.tag] : null;

            return (
              <li
                key={`${interview.id}-${point.at}`}
                className="rounded-lg border border-pref-divider bg-white p-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  {url && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="h-auto min-h-8 border-pref-pill-bg bg-pref-surface-tint px-3 py-1 text-xs font-bold text-pref-accent-deep hover:bg-pref-pill-bg/60"
                    >
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        <Play className="size-3 fill-current" />
                        <span>{point.at}〜 動画で確認</span>
                        <ExternalLink className="size-3" />
                      </a>
                    </Button>
                  )}
                  {tag && (
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-bold",
                        tag.className
                      )}
                    >
                      {tag.label}
                    </span>
                  )}
                </div>
                <p className="mt-2 break-words text-sm leading-relaxed text-mirai-text">
                  {point.text}
                </p>
              </li>
            );
          })}
        </ul>
        {interview.note && (
          <p className="mt-3 text-xs leading-relaxed text-mirai-text-subtle">
            ※ {interview.note}
          </p>
        )}
        <p className="mt-2 text-xs text-mirai-text-muted">
          出典：{interview.videoSource}（自動の文字起こしをもとに要約）
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
}
