"use client";

import { AlertTriangle, Clock, Radio, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HYAKUJO_TOPICS } from "../../shared/config";
import { getInitialHyakujoSessionId } from "../../shared/data/sessions";
import type {
  HyakujoOverviewConfig,
  HyakujoRssItem,
  HyakujoSession,
} from "../../shared/types";
import {
  extractQuestioners,
  filterHyakujoExchanges,
  type HyakujoExchangeFilter,
} from "../../shared/utils/filter-exchanges";
import { HyakujoExchangeCard } from "./hyakujo-exchange-card";
import { HyakujoFilterPanel } from "./hyakujo-filter-panel";
import { HyakujoInterviews } from "./hyakujo-interviews";
import { HyakujoOverviewBox } from "./hyakujo-overview-box";
import { HyakujoRssSidebar } from "./hyakujo-rss-sidebar";
import { HyakujoSessionRecap } from "./hyakujo-session-recap";

interface HyakujoPageClientProps {
  overview: HyakujoOverviewConfig;
  sessions: readonly HyakujoSession[];
  rssItems: HyakujoRssItem[];
}

const EMPTY_FILTER: HyakujoExchangeFilter = {
  keyword: "",
  witness: "all",
  questioner: "all",
  topic: "all",
};

export function HyakujoPageClient({
  overview,
  sessions,
  rssItems,
}: HyakujoPageClientProps) {
  const [selectedSessionId, setSelectedSessionId] = useState<string>(() =>
    getInitialHyakujoSessionId(sessions)
  );
  const [filter, setFilter] = useState(EMPTY_FILTER);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === selectedSessionId) ?? sessions[0],
    [sessions, selectedSessionId]
  );

  const questioners = useMemo(
    () => (activeSession ? extractQuestioners(activeSession.exchanges) : []),
    [activeSession]
  );

  const availableTopics = useMemo(
    () =>
      activeSession
        ? HYAKUJO_TOPICS.filter((topic) =>
            activeSession.exchanges.some((exchange) => exchange.topic === topic)
          )
        : [],
    [activeSession]
  );

  const filteredExchanges = useMemo(
    () =>
      activeSession
        ? filterHyakujoExchanges(activeSession.exchanges, filter)
        : [],
    [activeSession, filter]
  );

  const hasActiveFilter =
    filter.keyword.trim().length > 0 ||
    filter.witness !== "all" ||
    filter.questioner !== "all" ||
    filter.topic !== "all";

  const handleSelectSession = (sessionId: string) => {
    setSelectedSessionId(sessionId);
    // 証人や質問者は回ごとに違うため戻す。キーワードは回をまたいで使えるよう残す
    setFilter((prev) => ({ ...EMPTY_FILTER, keyword: prev.keyword }));
  };

  const handleResetFilters = () => setFilter(EMPTY_FILTER);

  return (
    <div className="mx-auto max-w-[1200px] overflow-x-clip px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* ヒーロー＆導入エリア */}
      <div className="space-y-4">
        <Breadcrumb
          items={[
            { label: "ホーム", href: "/" },
            { label: "委員会", href: "/committees" },
            { label: "百条委員会（特設）" },
          ]}
        />

        <section className="rounded-[24px] bg-pref-hero p-4 sm:rounded-[28px] sm:p-8 pc:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-pref-pill-bg px-3 py-1 text-xs font-bold text-pref-pill-text">
              <Sparkles className="size-3.5 shrink-0" />
              <span>特設コーナー</span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-pref-accent-deep">
              <Radio className="size-3.5 shrink-0 text-rose-600" />
              <span>報道各社YouTube文字起こし速報版</span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-mirai-surface-warm px-3 py-1 text-xs font-medium text-pref-beige-text">
              <Clock className="size-3.5 shrink-0" />
              <span>最終更新：{overview.lastUpdated}</span>
            </span>
          </div>

          {/* PCは説明と注意書きを横に並べ、絞り込みが早く見えるよう高さを抑える */}
          <div className="mt-4 grid gap-4 pc:grid-cols-2 pc:gap-8">
            <div>
              <h1 className="font-rounded text-2xl font-bold leading-snug text-mirai-text sm:text-3xl pc:text-2xl pcl:text-3xl">
                福岡県議会 百条委員会 速報まとめ
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-mirai-text-secondary sm:text-base pc:text-sm">
                県議会公式の会議録公開を待たず、報道各社のYouTube配信アーカイブの文字起こしをもとに、百条委員会での主なやり取りや証言の対立点を論点・証人ごとに整理した速報ページです。
              </p>
            </div>

            {/* 免責・透明性バナー */}
            <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm pc:p-3 pc:text-xs">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-700" />
              <div className="space-y-1">
                <p className="font-bold">
                  速報版に関するご注意（免責・透明性）
                </p>
                <p>
                  本ページは報道各社のYouTube配信におけるAI文字起こし・要約を用いた「速報版」です。自動音声認識による誤変換や発言者の取り違えが生じる可能性があるため、正確な発言内容は各カードの「出典動画で確認（該当タイムスタンプ）」および後日公開される福岡県議会公式会議録にてご確認ください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 「そもそも、この百条委員会は何を調べているの？」折りたたみボックス */}
        <HyakujoOverviewBox overview={overview} />
      </div>

      {/* メインコンテンツ（1列：開催回タブ → 絞り込み → 中身総括 → やり取りカード → 関連ニュース＆出典リンク） */}
      <div className="mt-8 space-y-6 pc:mt-6">
        {/* 開催回タブセレクター（横スクロールなしの折り返しグリッド） */}
        <section aria-label="開催回の選択">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 pc:grid-cols-4">
            {sessions.map((session) => {
              const isSelected = activeSession?.id === session.id;
              return (
                <Button
                  key={session.id}
                  type="button"
                  variant="ghost"
                  onClick={() => handleSelectSession(session.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "h-auto min-w-0 w-full flex-col items-start gap-1 whitespace-normal rounded-2xl border px-3 py-2.5 text-left transition-all sm:px-4 sm:py-3 pc:py-2",
                    isSelected
                      ? "border-pref-accent bg-white shadow-sm ring-1 ring-pref-accent/20 hover:bg-white"
                      : "border-mirai-border/60 bg-pref-surface-sub text-mirai-text-secondary hover:border-pref-pill-bg hover:bg-white"
                  )}
                >
                  <span className="flex w-full flex-wrap items-center justify-between gap-1">
                    <span
                      className={cn(
                        "text-xs font-bold",
                        isSelected ? "text-pref-accent-deep" : "text-mirai-text"
                      )}
                    >
                      {session.label}
                    </span>
                    {session.isLatest && (
                      <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800 pc:py-0">
                        最新
                      </span>
                    )}
                  </span>
                  <span
                    title={session.shortTitle}
                    className="line-clamp-1 w-full text-xs font-bold text-mirai-text sm:text-sm pc:line-clamp-2 pc:text-xs pcl:text-sm"
                  >
                    {session.shortTitle}
                  </span>
                  {/* PCは絞り込みまで見えるよう、回の横の日付だけにする */}
                  <span className="w-full text-[11px] font-normal text-mirai-text-muted pc:hidden">
                    {session.date}
                  </span>
                </Button>
              );
            })}
          </div>
        </section>

        {activeSession && (
          <>
            <HyakujoFilterPanel
              filter={filter}
              onChange={(changes) =>
                setFilter((prev) => ({ ...prev, ...changes }))
              }
              onReset={handleResetFilters}
              isActive={hasActiveFilter}
              witnesses={activeSession.witnesses}
              questioners={questioners}
              topics={availableTopics}
              matchedCount={filteredExchanges.length}
              totalCount={activeSession.exchanges.length}
            />

            {/* 絞り込み中は結果が絞り込みのすぐ下に来るよう、総括を隠す */}
            {hasActiveFilter && (
              <p className="text-xs text-mirai-text-secondary">
                絞り込み中は、この回の総括を隠しています。リセットすると戻ります。
              </p>
            )}
            <div className={cn("space-y-6", hasActiveFilter && "hidden")}>
              {/* 選択中の開催回サマリー＆中身総括 */}
              <HyakujoSessionRecap
                key={activeSession.id}
                session={activeSession}
              />

              {/* 尋問後の取材・会見（ある回のみ） */}
              <HyakujoInterviews interviews={activeSession.interviews ?? []} />
            </div>

            {/* やり取りカード一覧 */}
            <section aria-label="主なやり取り一覧" className="space-y-4">
              {filteredExchanges.length > 0 ? (
                filteredExchanges.map((exchange) => (
                  <HyakujoExchangeCard key={exchange.id} exchange={exchange} />
                ))
              ) : (
                <div className="rounded-2xl border border-mirai-border/60 bg-white p-8 text-center">
                  <p className="text-sm font-medium text-mirai-text-secondary">
                    条件に一致するやり取りが見つかりませんでした。
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleResetFilters}
                    className="mt-4"
                  >
                    絞り込み条件をリセット
                  </Button>
                </div>
              )}
            </section>
          </>
        )}

        {/* 下部：主要メディアRSS＆出典リンク集 */}
        <HyakujoRssSidebar items={rssItems} />
      </div>
    </div>
  );
}
