import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";
import { MembersPage } from "@/features/members/server/components/members-page";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `議員一覧 | ${siteConfig.siteName}`,
  description:
    "福岡県議会の議員を会派や選挙区から探し、本会議での質問と委員会での質疑をまとめて見られます。",
};

export default function Page() {
  return (
    <Container wide className="py-8">
      <MembersPage />
    </Container>
  );
}
