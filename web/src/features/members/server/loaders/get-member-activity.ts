import "server-only";
import type { MemberMeeting, MemberQuestion } from "../../shared/types";
import { groupByMeeting, sortQuestions } from "../../shared/utils/member-utils";
import {
  findQuestionsByMember,
  findTopicsByMember,
} from "../repositories/member-activity-repository";

/** 1人の議員の、本会議での質問と委員会での質疑 */
export async function getMemberActivity(
  name: string
): Promise<{ questions: MemberQuestion[]; meetings: MemberMeeting[] }> {
  const [questions, topics] = await Promise.all([
    findQuestionsByMember(name),
    findTopicsByMember(name),
  ]);
  return {
    questions: sortQuestions(questions),
    meetings: groupByMeeting(topics, name),
  };
}
