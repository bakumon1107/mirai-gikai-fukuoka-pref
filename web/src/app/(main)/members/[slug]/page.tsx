import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";
import { MemberDetailView } from "@/features/members/server/components/member-detail-view";
import { getMemberActivity } from "@/features/members/server/loaders/get-member-activity";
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

export default async function MemberPage({ params }: Props) {
  const { slug } = await params;
  const member = MEMBERS.find((m) => m.slug === slug);
  if (!member) notFound();

  const activity = await getMemberActivity(member.name);

  return (
    <Container wide className="py-8">
      <MemberDetailView member={member} {...activity} />
    </Container>
  );
}
