import { ArrowRight, Radio, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ENABLE_HYAKUJO_SPECIAL, HYAKUJO_OVERVIEW } from "../../shared/config";

/**
 * トップページ（/）のヒーロー直下に配置する百条委員会特設バナー。
 * ENABLE_HYAKUJO_SPECIAL が false のときは何も描画しない。
 */
export function HyakujoTopBanner() {
  if (!ENABLE_HYAKUJO_SPECIAL) {
    return null;
  }

  return (
    <section
      aria-label="福岡県議会 百条委員会 速報まとめ"
      className="mx-4 mt-4 pc:mx-16"
    >
      <div className="rounded-[24px] border border-pref-pill-bg bg-gradient-to-br from-pref-hero via-white to-pref-surface-tint p-5 shadow-xs pc:rounded-[28px] pc:px-8 pc:py-6">
        <div className="flex flex-col gap-4 pc:flex-row pc:items-center pc:justify-between pc:gap-8">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-pref-pill-bg px-3 py-1 text-xs font-bold text-pref-pill-text">
                <Sparkles className="size-3.5 shrink-0" />
                <span>特設コーナー・速報更新中</span>
              </span>
              <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-pref-accent-deep shadow-2xs">
                <Radio className="size-3.5 shrink-0 text-rose-600" />
                <span>{HYAKUJO_OVERVIEW.latestBadgeNote}</span>
              </span>
            </div>

            <h2 className="font-rounded text-lg font-bold leading-snug text-mirai-text pc:text-2xl">
              福岡県議会 百条委員会 速報まとめ
            </h2>

            <p className="max-w-3xl text-xs leading-relaxed text-mirai-text-secondary pc:text-sm">
              金銭授受疑惑・海外視察の公文書改ざん問題を追う百条委員会のやり取りを、報道各社のYouTube文字起こしから論点・証人ごとに整理しています。
            </p>
          </div>

          <div className="shrink-0">
            <Button
              asChild
              className="h-11 border-0 bg-pref-accent px-5 text-sm font-bold text-white shadow-xs hover:bg-pref-accent-hover hover:opacity-100"
            >
              <Link href="/hyakujo">
                <span>百条委員会の速報を見る</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
