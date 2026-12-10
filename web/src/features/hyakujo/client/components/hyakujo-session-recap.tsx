"use client";

import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  HelpCircle,
  Play,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { HyakujoSession } from "../../shared/types";
import { isSafeHttpUrl } from "../../shared/utils/build-youtube-url";

interface HyakujoSessionRecapProps {
  session: HyakujoSession;
}

export function HyakujoSessionRecap({ session }: HyakujoSessionRecapProps) {
  const [recapOpen, setRecapOpen] = useState(false);
  const safeYoutubeUrl = isSafeHttpUrl(session.youtubeUrl)
    ? session.youtubeUrl
    : "";
  const stanceSummary = session.recap.stanceSummary ?? [];
  const verificationSources = session.verificationSources ?? [];

  return (
    <section className="overflow-hidden rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs sm:p-6">
      {/* 上段：開催回メタ情報＆出典動画リンク */}
      <div className="flex flex-col gap-4 border-b border-pref-divider pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-mirai-text-subtle">
            <span className="inline-flex items-center gap-1 rounded-full bg-pref-pill-bg px-3 py-1 font-bold text-pref-pill-text">
              {session.label}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="size-3.5" />
              {session.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              録画時間：{session.duration}
            </span>
          </div>

          {safeYoutubeUrl && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-pref-accent/40 bg-pref-surface-tint text-pref-accent-deep hover:bg-pref-pill-bg/60"
            >
              <a
                href={safeYoutubeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play className="size-3.5 fill-current" />
                <span>出典動画を見る</span>
                <ExternalLink className="size-3.5" />
              </a>
            </Button>
          )}
        </div>

        <div>
          <h2 className="font-rounded text-lg font-bold leading-snug text-mirai-text sm:text-xl">
            {session.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
            {session.summary}
          </p>
          <p className="mt-1.5 text-xs text-mirai-text-muted">
            主な動画出典：{session.videoSource}
          </p>
          {verificationSources.length > 0 && (
            <div className="mt-3 rounded-xl border border-pref-divider bg-pref-surface-sub px-3.5 py-2.5">
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-pref-accent-deep">
                <ShieldCheck className="size-3.5 shrink-0 text-pref-accent" />
                <span>
                  複数ソース照合・検証済み（文字起こし補正＋報道記事クロスチェック）
                </span>
              </p>
              <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-mirai-text-subtle">
                {verificationSources.map((source, index) => (
                  <li key={`${session.id}-source-${index}`}>・{source}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* 下段：証人ごとの主張まとめ＋詳しい総括（折りたたみ） */}
      <div className="mt-4 space-y-4">
        {/* 証人ごとの主張ひとことまとめ（ある回のみすぐ表示） */}
        {stanceSummary.length > 0 && (
          <div className="rounded-xl border border-pref-pill-bg bg-pref-surface-tint p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-pref-accent-deep">
              <UserCheck className="size-4 shrink-0 text-pref-accent" />
              <span>この回の証人ごとの主張ひとことまとめ</span>
            </div>
            <div className="grid gap-2.5 md:grid-cols-2">
              {stanceSummary.map((item) => (
                <div
                  key={item.name}
                  className="min-w-0 rounded-lg border border-pref-divider bg-white p-3"
                >
                  <p className="break-words text-xs font-bold text-pref-accent-deep sm:text-sm">
                    {item.name}
                  </p>
                  <p className="mt-1 break-words text-xs leading-relaxed text-mirai-text-secondary">
                    {item.stance}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <Collapsible
          open={recapOpen}
          onOpenChange={setRecapOpen}
          className="rounded-xl border border-pref-divider bg-pref-surface-sub"
        >
          <CollapsibleTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              className="flex h-auto w-full items-center justify-between gap-2 whitespace-normal rounded-xl px-4 py-3 text-left text-xs font-bold leading-relaxed text-pref-accent-deep hover:bg-pref-surface-tint sm:text-sm"
            >
              <span className="min-w-0">
                この回の詳しい総括を見る（確認できた事実{" "}
                {session.recap.confirmed.length}・争点{" "}
                {session.recap.conflicts.length}・課題{" "}
                {session.recap.unresolved.length}）
              </span>
              <span className="flex shrink-0 items-center gap-1 text-xs font-medium">
                <span>{recapOpen ? "閉じる" : "開く"}</span>
                {recapOpen ? (
                  <ChevronUp className="size-4" />
                ) : (
                  <ChevronDown className="size-4" />
                )}
              </span>
            </Button>
          </CollapsibleTrigger>

          <CollapsibleContent className="space-y-3 border-t border-pref-divider p-4">
            {/* 確認できた事実 */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-900">
                <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                <span>確認できた事実</span>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-mirai-text sm:text-sm">
                {session.recap.confirmed.map((item, index) => (
                  <li
                    key={`${session.id}-confirmed-${index}`}
                    className="flex items-start gap-2"
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-600"
                    />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 食い違い・主な争点 */}
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-rose-900">
                <Zap className="size-4 shrink-0 text-rose-600" />
                <span>食い違い・主な争点</span>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-mirai-text sm:text-sm">
                {session.recap.conflicts.map((item, index) => (
                  <li
                    key={`${session.id}-conflict-${index}`}
                    className="flex items-start gap-2"
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-rose-600"
                    />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 未解明・残された課題 */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-900">
                <HelpCircle className="size-4 shrink-0 text-amber-600" />
                <span>未解明・残された課題</span>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-mirai-text sm:text-sm">
                {session.recap.unresolved.map((item, index) => (
                  <li
                    key={`${session.id}-unresolved-${index}`}
                    className="flex items-start gap-2"
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-600"
                    />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </section>
  );
}
