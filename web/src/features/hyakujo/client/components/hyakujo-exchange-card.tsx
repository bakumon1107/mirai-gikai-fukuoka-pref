"use client";

import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  MessageSquare,
  MessageSquareQuote,
  Pin,
  Play,
  User,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type { HyakujoExchange, HyakujoTopic } from "../../shared/types";
import { buildYouTubeTimestampUrl } from "../../shared/utils/build-youtube-url";

interface HyakujoExchangeCardProps {
  exchange: HyakujoExchange;
}

const TOPIC_BADGE_STYLES: Record<HyakujoTopic, string> = {
  金銭授受疑惑: "border-rose-200 bg-rose-50 text-rose-800",
  "海外視察・公文書改ざん": "border-indigo-200 bg-indigo-50 text-indigo-800",
  委員会運営: "border-teal-200 bg-teal-50 text-teal-800",
};

function formatSpeakerPreview(speaker: string): string {
  const names = speaker
    .split("・")
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
  if (names.length <= 2) {
    return speaker;
  }
  return `${names[0]} ほか${names.length - 1}名`;
}

export function HyakujoExchangeCard({ exchange }: HyakujoExchangeCardProps) {
  const [detailOpen, setDetailOpen] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(false);

  const timestampUrl = buildYouTubeTimestampUrl(
    exchange.videoUrl,
    exchange.timestampSeconds
  );

  return (
    <article className="overflow-hidden rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm sm:p-5">
      {/* カード上部：テーマタグ・証人バッジ・出典動画ボタン */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold",
              TOPIC_BADGE_STYLES[exchange.topic]
            )}
          >
            {exchange.topic}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-mirai-surface-grouped px-2.5 py-0.5 text-xs font-medium text-mirai-text-secondary">
            <User className="size-3.5 shrink-0 text-mirai-text-subtle" />
            <span>{exchange.witness}</span>
          </span>
        </div>

        {timestampUrl && (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-auto min-h-8 max-w-full whitespace-normal border-pref-pill-bg bg-pref-surface-tint px-3 py-1 text-xs font-bold text-pref-accent-deep hover:bg-pref-pill-bg/60"
          >
            <a href={timestampUrl} target="_blank" rel="noopener noreferrer">
              <Play className="size-3 fill-current" />
              <span>{exchange.timestamp}〜 出典動画で確認</span>
              <ExternalLink className="size-3" />
            </a>
          </Button>
        )}
      </div>

      {/* 論点見出し */}
      <h3 className="mt-3 font-rounded text-base font-bold leading-snug text-mirai-text sm:text-lg">
        {exchange.headline}
      </h3>

      {/* 要点・質問・答弁の詳細アコーディオン（デフォルト閉じ） */}
      <Collapsible
        open={detailOpen}
        onOpenChange={setDetailOpen}
        className="mt-3 border-t border-pref-divider pt-2.5"
      >
        <CollapsibleTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-auto min-h-8 w-full justify-between gap-2 whitespace-normal rounded-lg px-2 py-1.5 text-left text-xs font-bold text-pref-accent-deep hover:bg-pref-surface-tint"
          >
            <span className="min-w-0 break-words leading-relaxed">
              {detailOpen
                ? "要点・質問・答弁の詳細を閉じる"
                : `要点・質問・答弁の詳細を見る（${formatSpeakerPreview(exchange.question.speaker)} ⇄ ${formatSpeakerPreview(exchange.answer.speaker)}）`}
            </span>
            {detailOpen ? (
              <ChevronUp className="size-4 shrink-0" />
            ) : (
              <ChevronDown className="size-4 shrink-0" />
            )}
          </Button>
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-3">
          {/* 要点ボックス */}
          <div className="mb-3 rounded-xl border border-pref-divider bg-pref-surface-sub px-4 py-3">
            <p className="text-xs font-bold text-pref-accent-deep">要点</p>
            <p className="mt-1 break-words text-sm leading-relaxed text-mirai-text">
              {exchange.oneLineSummary}
            </p>
          </div>

          {/* 発言者ヘッダー */}
          <div className="grid gap-2 md:grid-cols-2">
            <div className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5">
              <MessageSquare className="mt-0.5 size-4 shrink-0 text-sky-700" />
              <div className="min-w-0">
                <span className="inline-block rounded bg-sky-100 px-1.5 py-0.5 text-[11px] font-bold text-sky-900">
                  質問
                </span>
                <p className="mt-0.5 text-xs font-bold text-mirai-text sm:text-sm">
                  {exchange.question.speaker}
                </p>
                <p className="text-[11px] text-mirai-text-subtle">
                  {exchange.question.faction}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2.5">
              <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-teal-700" />
              <div className="min-w-0">
                <span className="inline-block rounded bg-teal-100 px-1.5 py-0.5 text-[11px] font-bold text-teal-900">
                  答弁
                </span>
                <p className="mt-0.5 text-xs font-bold text-mirai-text sm:text-sm">
                  {exchange.answer.speaker}
                </p>
                <p className="text-[11px] text-mirai-text-subtle">
                  {exchange.answer.role}
                </p>
              </div>
            </div>
          </div>

          {/* やり取り本体：1対1対応できる場合は行ごとに Q/A を横揃え、件数が異なる場合は上下に整理 */}
          {exchange.question.points.length === exchange.answer.points.length &&
          exchange.question.points.length > 0 ? (
            <div className="mt-2.5 space-y-2.5">
              {exchange.question.points.map((qPoint, index) => {
                const aPoint = exchange.answer.points[index];
                const showNumber = exchange.question.points.length > 1;
                return (
                  <div
                    key={`${exchange.id}-pair-${index}`}
                    className="grid gap-2 rounded-xl border border-pref-divider bg-pref-surface-sub/60 p-2.5 md:grid-cols-2"
                  >
                    <div className="flex items-start gap-2 rounded-lg border border-sky-200/80 bg-sky-50/80 p-3 text-xs leading-relaxed text-mirai-text sm:text-sm">
                      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {showNumber ? `Q${index + 1}` : "Q"}
                      </span>
                      <span className="min-w-0 break-words">{qPoint}</span>
                    </div>
                    <div className="flex items-start gap-2 rounded-lg border border-teal-200/80 bg-teal-50/80 p-3 text-xs leading-relaxed text-mirai-text sm:text-sm">
                      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full bg-teal-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {showNumber ? `A${index + 1}` : "A"}
                      </span>
                      <span className="min-w-0 break-words">{aPoint}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-2.5 space-y-2.5">
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5">
                <p className="mb-2 text-[11px] font-bold text-sky-900">
                  質問・論点
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-mirai-text sm:text-sm">
                  {exchange.question.points.map((point, index) => (
                    <li
                      key={`${exchange.id}-q-${index}`}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        Q{index + 1}
                      </span>
                      <span className="min-w-0 break-words">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5">
                <p className="mb-2 text-[11px] font-bold text-teal-900">
                  答弁・決定内容
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-mirai-text sm:text-sm">
                  {exchange.answer.points.map((point, index) => (
                    <li
                      key={`${exchange.id}-a-${index}`}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full bg-teal-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        A{index + 1}
                      </span>
                      <span className="min-w-0 break-words">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* その後（note がある場合のみ） */}
          {exchange.note && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950 sm:text-sm">
              <Pin className="mt-0.5 size-4 shrink-0 text-amber-700" />
              <div className="min-w-0 break-words">
                <span className="font-bold">その後・補足：</span>
                <span>{exchange.note}</span>
              </div>
            </div>
          )}

          {/* 文字起こし原文アコーディオン（デフォルト閉じ） */}
          <Collapsible
            open={transcriptOpen}
            onOpenChange={setTranscriptOpen}
            className="mt-3 border-t border-pref-divider pt-2.5"
          >
            <CollapsibleTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-auto w-full justify-between gap-2 whitespace-normal rounded-lg px-2 py-1.5 text-left text-xs font-medium leading-relaxed text-mirai-text-subtle hover:bg-pref-surface-tint hover:text-pref-accent-deep"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <FileText className="size-3.5 shrink-0" />
                  <span>
                    文字起こし原文を見る（出典：{exchange.videoSource}）
                  </span>
                </span>
                {transcriptOpen ? (
                  <ChevronUp className="size-4 shrink-0" />
                ) : (
                  <ChevronDown className="size-4 shrink-0" />
                )}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 rounded-xl bg-mirai-surface-grouped p-4">
              <p className="mb-1.5 break-words text-[11px] font-bold text-mirai-text-subtle">
                出典：{exchange.videoSource}（{exchange.timestamp}〜付近）
              </p>
              <p className="whitespace-pre-line break-words text-xs leading-relaxed text-mirai-text-secondary">
                {exchange.rawTranscript}
              </p>
            </CollapsibleContent>
          </Collapsible>
        </CollapsibleContent>
      </Collapsible>
    </article>
  );
}
