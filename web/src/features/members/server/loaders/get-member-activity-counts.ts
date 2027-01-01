import "server-only";
import { unstable_cache } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";
import type { MemberActivityCount } from "../../shared/types";
import { countActivities } from "../../shared/utils/member-utils";
import {
  findAllExchangeQuestioners,
  findAllQuestionerNames,
} from "../repositories/member-activity-repository";

/** 氏名（空白なし）ごとの、質問の回数と委員会の質疑の件数 */
export const getMemberActivityCounts = unstable_cache(
  async (): Promise<Record<string, MemberActivityCount>> => {
    const [questionerNames, exchangeQuestioners] = await Promise.all([
      findAllQuestionerNames(),
      findAllExchangeQuestioners(),
    ]);
    return countActivities(questionerNames, exchangeQuestioners);
  },
  ["member-activity-counts-v1"],
  { revalidate: 600, tags: [CACHE_TAGS.GENERAL_QUESTIONS] }
);
