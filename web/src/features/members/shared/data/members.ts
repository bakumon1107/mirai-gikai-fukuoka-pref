import type { Member } from "../types";
import roster from "./members.json";

/**
 * 議員名簿。県議会の公式サイトから `packages/seed/fukuoka/scrape-members.py` で作る。
 * 84人で変更も少ないため、DBではなくファイルで持つ（変更はPRの差分で確認できる）。
 */
export const MEMBERS: Member[] = roster.members;

/** 名簿の時点（例: 令和8年12月22日） */
export const MEMBERS_AS_OF: string = roster.asOf;
