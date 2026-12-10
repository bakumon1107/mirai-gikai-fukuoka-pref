import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HyakujoPageClient } from "@/features/hyakujo/client/components/hyakujo-page-client";
import { loadHyakujoRss } from "@/features/hyakujo/server/loaders/load-hyakujo-rss";
import {
  ENABLE_HYAKUJO_SPECIAL,
  HYAKUJO_OVERVIEW,
} from "@/features/hyakujo/shared/config";
import { HYAKUJO_SESSIONS } from "@/features/hyakujo/shared/data/sessions";

export const metadata: Metadata = {
  title: "福岡県議会 百条委員会 速報まとめ | みらい議会＠福岡県",
  description:
    "福岡県議会・百条委員会（金銭授受疑惑・海外視察の公文書改ざん問題）のやり取りを、報道各社のYouTube文字起こしから論点・証人ごとに整理した速報まとめページです。",
};

export default async function HyakujoPage() {
  if (!ENABLE_HYAKUJO_SPECIAL) {
    notFound();
  }

  const rssItems = await loadHyakujoRss();

  return (
    <HyakujoPageClient
      overview={HYAKUJO_OVERVIEW}
      sessions={HYAKUJO_SESSIONS}
      rssItems={rssItems}
    />
  );
}
