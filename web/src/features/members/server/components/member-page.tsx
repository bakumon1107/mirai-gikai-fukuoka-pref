import "server-only";
import { notFound } from "next/navigation";
import { MEMBERS } from "../../shared/data/members";
import { getMemberActivity } from "../loaders/get-member-activity";
import { MemberDetailView } from "./member-detail-view";

export async function MemberPage({ slug }: { slug: string }) {
  const member = MEMBERS.find((m) => m.slug === slug);
  if (!member) notFound();

  const activity = await getMemberActivity(member.name);
  return <MemberDetailView member={member} {...activity} />;
}
