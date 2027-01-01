import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";
import { MemberPage } from "@/features/members/server/components/member-page";
import { MEMBERS } from "@/features/members/shared/data/members";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = MEMBERS.find((m) => m.slug === slug);
  if (!member) return { title: "議員が見つかりません" };

  return {
    title: `${member.name} 議員 | ${siteConfig.siteName}`,
    description: `福岡県議会 ${member.name} 議員の本会議での質問と、委員会での質疑のまとめ。`,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  return (
    <Container wide className="py-8">
      <MemberPage slug={slug} />
    </Container>
  );
}
