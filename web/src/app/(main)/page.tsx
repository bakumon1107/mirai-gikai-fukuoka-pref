import { About } from "@/components/top/about";
import { TopHero } from "@/features/top-hero/server/components/top-hero";
import { loadTopHeroData } from "@/features/top-hero/server/loaders/load-top-hero-data";
import { BottomCards } from "@/features/top-sections/server/components/bottom-cards";
import { CommitteeSection } from "@/features/top-sections/server/components/committee-section";
import { QuestionsSection } from "@/features/top-sections/server/components/questions-section";
import { SessionBand } from "@/features/top-sections/server/components/session-band";
import { ThemeSection } from "@/features/top-sections/server/components/theme-section";
import { loadTopSectionsData } from "@/features/top-sections/server/loaders/load-top-sections-data";
import { JimuJigyoArchiveSection } from "@/components/top/jimu-jigyo-archive-section";
import { PastSessionsSection } from "@/components/top/past-sessions-section";
import { TeamMirai } from "@/components/top/team-mirai";
import { siteConfig } from "@/config/site.config";
import { getDifficultyLevel } from "@/features/bill-difficulty/server/loaders/get-difficulty-level";
import { YEAR_METADATA } from "@/features/jimu-jigyo/server/loaders/load-jimu-jigyo-list";
import { BillDisclaimer } from "@/features/bills/client/components/bill-detail/bill-disclaimer";
import { getSessionsWithBudget } from "@/features/budget-overview/server/loaders/get-sessions-with-budget";
import { HomeChatSection } from "@/features/chat/server/components/home-chat-section";
import { getAllPastSessions } from "@/features/council-sessions/server/loaders/get-all-past-sessions";
import { HyakujoTopBanner } from "@/features/hyakujo/client/components/hyakujo-top-banner";
import { ENABLE_HYAKUJO_SPECIAL } from "@/features/hyakujo/shared/config";
import { PressConferenceArchiveSection } from "@/features/press-conferences/client/components/press-conference-archive-section";
import { getPressConferences } from "@/features/press-conferences/server/loaders/get-press-conferences";

export default async function Home() {
  const [
    heroData,
    sectionsData,
    currentDifficulty,
    pastSessions,
    budgetSessions,
    pressConferences,
  ] = await Promise.all([
    loadTopHeroData(),
    loadTopSectionsData(),
    getDifficultyLevel(),
    getAllPastSessions(),
    getSessionsWithBudget(),
    getPressConferences(),
  ]);

  return (
    <>
      {/* ヒーロー（設計書 5.3節） */}
      <TopHero
        currentSession={heroData.currentSession}
        nextSession={heroData.nextSession}
        latestConference={heroData.latestConference}
        recentConferences={heroData.recentConferences}
        inSessionCounts={heroData.inSessionCounts}
        today={heroData.today}
      />

      {/* 百条委員会 特設バナー（フラグOFFで非表示） */}
      {ENABLE_HYAKUJO_SPECIAL && <HyakujoTopBanner />}

      {/* 定例会の帯（設計書 5.5節） */}
      <SessionBand slots={sectionsData.sessionSlots} />

      {/* 委員会の最新の話し合い（設計書 5.6節） */}
      <CommitteeSection
        meetings={sectionsData.committeeMeetings}
        isInSession={heroData.currentSession !== null}
      />

      {/* 代表質問・一般質問から（設計書 5.7節） */}
      <QuestionsSection
        questions={sectionsData.questions}
        sessionName={sectionsData.questionSessionName}
      />

      {/* 気になるテーマから（設計書 5.8節） */}
      <ThemeSection />

      {/* 下段カード（設計書 5.9節） */}
      <BottomCards
        budgetSlug={sectionsData.budgetSlug}
        budgetLabel={sectionsData.budgetLabel}
        jimuJigyoSlug={YEAR_METADATA[0].slug}
        billSummary={sectionsData.billSummary}
        billsSessionSlug={sectionsData.billsSessionSlug}
        isInSession={sectionsData.isBillSessionInSession}
      />

      {/* 過去の定例会セクション（Archive）。ここから下も、左右の余白は上の各段（mx-4 pc:mx-16）に揃える */}
      <div className="bg-mirai-surface-muted py-10">
        <div className="mx-4 pc:mx-16">
          <PastSessionsSection
            sessions={pastSessions}
            budgetSessions={budgetSessions}
          />
        </div>
      </div>

      {/* 知事記者会見アーカイブセクション */}
      {pressConferences.length > 0 && (
        <div className="bg-white py-10">
          <div className="mx-4 pc:mx-16">
            <PressConferenceArchiveSection
              pressConferences={pressConferences}
            />
          </div>
        </div>
      )}

      {/* 事務事業評価セクション（Archive） */}
      <div className="bg-mirai-surface-muted py-10">
        <div className="mx-4 pc:mx-16">
          <JimuJigyoArchiveSection />
        </div>
      </div>

      <div className="mx-4 pc:mx-16 pc:grid pc:grid-cols-2 pc:gap-16">
        <div>
          {/* みらい議会とは セクション */}
          <About />

          {/* チームみらいについて セクション */}
          <TeamMirai />
        </div>

        {/* 免責事項 */}
        <div className="pc:pt-6">
          <BillDisclaimer />
        </div>
      </div>

      {/* チャット機能。議案の取得は HomeChatSection の中に閉じてあるので、
          無効な間は取得も走らない */}
      {siteConfig.features.aiChat && (
        <HomeChatSection currentDifficulty={currentDifficulty} />
      )}
    </>
  );
}
