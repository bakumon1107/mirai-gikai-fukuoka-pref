"use client";

import {
  AlertTriangle,
  Clock,
  ListFilter,
  Radio,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { HYAKUJO_TOPICS } from "../../shared/config";
import { getInitialHyakujoSessionId } from "../../shared/data/sessions";
import type {
  HyakujoOverviewConfig,
  HyakujoRssItem,
  HyakujoSession,
  HyakujoTopic,
} from "../../shared/types";
import {
  extractQuestioners,
  filterHyakujoExchanges,
} from "../../shared/utils/filter-exchanges";
import { useScrollToOnPc } from "../hooks/use-scroll-to-on-pc";
import { HyakujoExchangeCard } from "./hyakujo-exchange-card";
import { HyakujoInterviews } from "./hyakujo-interviews";
import { HyakujoOverviewBox } from "./hyakujo-overview-box";
import { HyakujoRssSidebar } from "./hyakujo-rss-sidebar";
import { HyakujoSessionRecap } from "./hyakujo-session-recap";

interface HyakujoPageClientProps {
  overview: HyakujoOverviewConfig;
  sessions: readonly HyakujoSession[];
  rssItems: HyakujoRssItem[];
}

export function HyakujoPageClient({
  overview,
  sessions,
  rssItems,
}: HyakujoPageClientProps) {
  const [selectedSessionId, setSelectedSessionId] = useState<string>(() =>
    getInitialHyakujoSessionId(sessions)
  );
  const [keyword, setKeyword] = useState("");
  const [selectedWitness, setSelectedWitness] = useState("all");
  const [selectedQuestioner, setSelectedQuestioner] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState<HyakujoTopic | "all">(
    "all"
  );

  const recapRef = useRef<HTMLDivElement>(null);
  const exchangesRef = useRef<HTMLElement>(null);
  const scrollToRecap = useScrollToOnPc(recapRef);
  const scrollToExchanges = useScrollToOnPc(exchangesRef);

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

  const filteredExchanges = useMemo(() => {
    if (!activeSession) return [];
    return filterHyakujoExchanges(activeSession.exchanges, {
      keyword,
      witness: selectedWitness,
      questioner: selectedQuestioner,
      topic: selectedTopic,
    });
  }, [
    activeSession,
    keyword,
    selectedWitness,
    selectedQuestioner,
    selectedTopic,
  ]);

  const hasActiveFilter =
    keyword.trim().length > 0 ||
    selectedWitness !== "all" ||
    selectedQuestioner !== "all" ||
    selectedTopic !== "all";

  const handleSelectSession = (sessionId: string) => {
    setSelectedSessionId(sessionId);
    setSelectedWitness("all");
    setSelectedQuestioner("all");
    setSelectedTopic("all");
    scrollToRecap();
  };

  const handleResetFilters = () => {
    setKeyword("");
    setSelectedWitness("all");
    setSelectedQuestioner("all");
    setSelectedTopic("all");
    scrollToExchanges();
  };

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

      {/* メインコンテンツ（スマホは1列：開催回タブ → 中身総括 → 絞り込み → やり取りカード → 関連ニュース＆出典リンク。PCは左に開催回と絞り込みをまとめて固定し、右に中身を出す）。
          左右の枠はスマホでは contents にして、order で1列の順に並べる */}
      <div className="mt-8 grid grid-cols-1 gap-6 pc:mt-6 pc:grid-cols-[300px_minmax(0,1fr)]">
        <div className="contents pc:sticky pc:top-28 pc:block pc:max-h-[calc(100dvh-8rem)] pc:space-y-4 pc:self-start pc:overflow-y-auto pc:p-px">
          {/* 開催回タブセレクター（横スクロールなしの折り返しグリッド。PCは絞り込みまで見えるよう回と日付だけにする） */}
          <section aria-label="開催回の選択" className="order-1">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 pc:grid-cols-2 pc:gap-1.5">
              {sessions.map((session) => {
                const isSelected = activeSession?.id === session.id;
                return (
                  <Button
                    key={session.id}
                    type="button"
                    variant="ghost"
                    onClick={() => handleSelectSession(session.id)}
                    aria-pressed={isSelected}
                    title={session.shortTitle}
                    className={cn(
                      "h-auto min-w-0 w-full flex-col items-start gap-1 whitespace-normal rounded-2xl border px-3 py-2.5 text-left transition-all sm:px-4 sm:py-3 pc:rounded-xl pc:px-2.5 pc:py-1.5",
                      isSelected
                        ? "border-pref-accent bg-white shadow-sm ring-1 ring-pref-accent/20 hover:bg-white"
                        : "border-mirai-border/60 bg-pref-surface-sub text-mirai-text-secondary hover:border-pref-pill-bg hover:bg-white"
                    )}
                  >
                    <span className="flex w-full flex-wrap items-center justify-between gap-1 pc:flex-nowrap">
                      <span
                        className={cn(
                          "text-xs font-bold",
                          isSelected
                            ? "text-pref-accent-deep"
                            : "text-mirai-text"
                        )}
                      >
                        {session.label}
                      </span>
                      {session.isLatest && (
                        <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800 pc:px-1 pc:py-0">
                          最新
                        </span>
                      )}
                    </span>
                    <span className="line-clamp-1 w-full text-xs font-bold text-mirai-text sm:text-sm pc:hidden">
                      {session.shortTitle}
                    </span>
                    <span className="w-full text-[11px] font-normal text-mirai-text-muted pc:hidden">
                      {session.date}
                    </span>
                  </Button>
                );
              })}
            </div>
            {/* スマホは総括の下に絞り込みがあるため、先に飛べるようにする */}
            {activeSession && (
              <a
                href="#hyakujo-filter"
                className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-pref-accent/40 bg-white px-4 py-2.5 text-sm font-bold text-pref-accent-deep pc:hidden"
              >
                <ListFilter className="size-4" />
                やり取り{activeSession.exchanges.length}件を絞り込む
              </a>
            )}
          </section>

          {activeSession && (
            /* 絞り込み・検索パネル */
            <section
              id="hyakujo-filter"
              aria-label="やり取りの絞り込みと検索"
              className="order-3 scroll-mt-28 rounded-2xl border border-mirai-border/60 bg-white p-4 shadow-xs sm:p-5 pc:p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pc:flex-col pc:items-stretch">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mirai-text-muted" />
                  <Input
                    type="search"
                    value={keyword}
                    onChange={(e) => {
                      setKeyword(e.target.value);
                      scrollToExchanges();
                    }}
                    placeholder="見出し・要点・証人名で検索"
                    aria-label="やり取りをキーワード検索（見出し・要点・証人名・原文など）"
                    className="rounded-full bg-pref-surface-sub pl-9 pr-9 text-sm"
                  />
                  {keyword && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setKeyword("");
                        scrollToExchanges();
                      }}
                      aria-label="検索キーワードをクリア"
                      className="absolute right-1 top-1/2 size-7 -translate-y-1/2 rounded-full text-mirai-text-muted hover:text-mirai-text"
                    >
                      <X className="size-3.5" />
                    </Button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <span className="text-xs font-bold text-pref-accent-deep">
                    該当 {filteredExchanges.length}件 / 全{" "}
                    {activeSession.exchanges.length}件
                  </span>
                  {hasActiveFilter && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleResetFilters}
                      className="h-7 rounded-full px-2.5 text-xs text-mirai-text-subtle hover:bg-pref-surface-tint hover:text-pref-accent-deep"
                    >
                      <RotateCcw className="size-3" />
                      <span>リセット</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* 証人・対象者フィルター */}
              {activeSession.witnesses.length > 0 && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold text-mirai-text-subtle">
                    証人・対象者で絞り込む
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selectedWitness === "all"}
                      onClick={() => {
                        setSelectedWitness("all");
                        scrollToExchanges();
                      }}
                      className={cn(
                        "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
                        selectedWitness === "all"
                          ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                          : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                      )}
                    >
                      全員を表示
                    </Button>
                    {activeSession.witnesses.map((witness) => (
                      <Button
                        key={witness}
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-pressed={selectedWitness === witness}
                        onClick={() => {
                          setSelectedWitness(witness);
                          scrollToExchanges();
                        }}
                        className={cn(
                          "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
                          selectedWitness === witness
                            ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                            : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                        )}
                      >
                        {witness}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* 質問者（委員）フィルター */}
              {questioners.length > 1 && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-bold text-mirai-text-subtle">
                    質問者（委員）で絞り込む
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selectedQuestioner === "all"}
                      onClick={() => {
                        setSelectedQuestioner("all");
                        scrollToExchanges();
                      }}
                      className={cn(
                        "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
                        selectedQuestioner === "all"
                          ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                          : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                      )}
                    >
                      すべて
                    </Button>
                    {questioners.map((questioner) => (
                      <Button
                        key={questioner}
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-pressed={selectedQuestioner === questioner}
                        onClick={() => {
                          setSelectedQuestioner(questioner);
                          scrollToExchanges();
                        }}
                        className={cn(
                          "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
                          selectedQuestioner === questioner
                            ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                            : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                        )}
                      >
                        {questioner}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* 調査テーマフィルター */}
              {availableTopics.length > 1 && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-bold text-mirai-text-subtle">
                    調査テーマで絞り込む
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-pressed={selectedTopic === "all"}
                      onClick={() => {
                        setSelectedTopic("all");
                        scrollToExchanges();
                      }}
                      className={cn(
                        "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
                        selectedTopic === "all"
                          ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                          : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                      )}
                    >
                      すべて
                    </Button>
                    {availableTopics.map((topic) => (
                      <Button
                        key={topic}
                        type="button"
                        variant="ghost"
                        size="sm"
                        aria-pressed={selectedTopic === topic}
                        onClick={() => {
                          setSelectedTopic(topic);
                          scrollToExchanges();
                        }}
                        className={cn(
                          "h-auto min-h-8 max-w-full whitespace-normal rounded-full px-3 py-1 text-left text-xs font-medium",
                          selectedTopic === topic
                            ? "bg-pref-pill-bg text-pref-pill-text hover:bg-pref-pill-bg"
                            : "bg-mirai-surface-grouped text-mirai-text-secondary hover:bg-pref-surface-tint"
                        )}
                      >
                        {topic}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </div>

        {activeSession && (
          <div className="contents pc:block pc:min-w-0 pc:space-y-6">
            <div
              ref={recapRef}
              className="order-2 min-w-0 scroll-mt-28 space-y-6"
            >
              {/* 選択中の開催回サマリー＆中身総括 */}
              <HyakujoSessionRecap
                key={activeSession.id}
                session={activeSession}
              />

              {/* 尋問後の取材・会見（ある回のみ） */}
              <HyakujoInterviews interviews={activeSession.interviews ?? []} />
            </div>

            {/* やり取りカード一覧 */}
            <section
              ref={exchangesRef}
              aria-label="主なやり取り一覧"
              className="order-4 min-w-0 scroll-mt-28 space-y-4"
            >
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
          </div>
        )}

        {/* 下部：主要メディアRSS＆出典リンク集 */}
        <div className="order-5 min-w-0 pc:col-span-2">
          <HyakujoRssSidebar items={rssItems} />
        </div>
      </div>
    </div>
  );
}
