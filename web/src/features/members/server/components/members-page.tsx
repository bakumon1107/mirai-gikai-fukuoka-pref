import "server-only";
import { MembersListView } from "../../client/components/members-list-view";
import { MEMBERS, MEMBERS_AS_OF } from "../../shared/data/members";
import { normalizeMemberName } from "../../shared/utils/member-utils";
import { getMemberActivityCounts } from "../loaders/get-member-activity-counts";

export async function MembersPage() {
  const counts = await getMemberActivityCounts();
  const members = MEMBERS.map((member) => ({
    ...member,
    activity: counts[normalizeMemberName(member.name)] ?? {
      questions: 0,
      exchanges: 0,
    },
  }));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2 rounded-2xl bg-gradient-to-br from-mirai-gradient-start to-mirai-gradient-end px-6 py-6">
        <h1 className="text-xl font-bold text-mirai-text sm:text-2xl">
          福岡県議会の議員
        </h1>
        <p className="text-sm leading-relaxed text-mirai-text-secondary">
          会派や選挙区から議員を探し、本会議での質問と委員会での質疑をまとめて見られます。
        </p>
      </header>
      <MembersListView members={members} />
      <p className="text-xs leading-relaxed text-mirai-text-muted">
        議員の情報は、福岡県議会公式ホームページの「議員の紹介」（
        {MEMBERS_AS_OF}
        現在）をもとにしています。質問と質疑の数は、このサイトに掲載しているものだけを数えています。現在の名簿に載っていない方の質疑は、各委員会のページで見られます。
      </p>
    </div>
  );
}
