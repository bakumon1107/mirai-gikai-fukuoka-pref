import "server-only";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { MEMBERS } from "../../shared/data/members";
import { buildMemberSlugs } from "../../shared/utils/member-utils";

/** 氏名から議員ページへのリンクを出す。名簿にいない氏名なら何も出さない */
export function MemberPageLink({ name }: { name: string }) {
  const slug = buildMemberSlugs(MEMBERS, [name])[name];
  if (!slug) return null;

  return (
    <Link
      href={`/members/${slug}`}
      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-accent hover:underline"
    >
      この議員のほかの質問・質疑を見る
      <ChevronRight className="size-4" />
    </Link>
  );
}
