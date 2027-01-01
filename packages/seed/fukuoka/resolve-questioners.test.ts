import { describe, expect, it } from "vitest";
import { classifySpeaker, type Speech } from "./parse-committee-minutes";
import { resolveQuestioners } from "./resolve-questioners";

function speech(voiceNo: number, label: string | null, text = "本文です。") {
  return {
    voiceNo,
    speakerLabel: label,
    speakerType: label ? classifySpeaker(label) : "unknown",
    text,
  } satisfies Speech;
}

describe("resolveQuestioners", () => {
  it("質問した委員の氏名を返す（答弁者は含めない）", () => {
    const speeches = [
      speech(1, "山田太郎委員"),
      speech(2, "鈴木総務課長"),
      speech(3, "山田太郎委員"),
    ];
    expect(resolveQuestioners(speeches, [1, 2, 3])).toEqual(["山田太郎"]);
  });

  it("複数の委員がいれば、発言順に全員返す", () => {
    const speeches = [
      speech(1, "山田太郎委員"),
      speech(2, "鈴木総務課長"),
      speech(3, "佐藤花子委員"),
    ];
    expect(resolveQuestioners(speeches, [1, 2, 3])).toEqual([
      "山田太郎",
      "佐藤花子",
    ]);
  });

  it("提案者として答える議員は、委員がいれば含めない", () => {
    const speeches = [speech(1, "山田太郎委員"), speech(2, "佐藤花子議員")];
    expect(resolveQuestioners(speeches, [1, 2])).toEqual(["山田太郎"]);
  });

  it("氏名が本文側に分断されたデータも復元する", () => {
    const speeches = [
      speech(1, "山", "太郎委員　ありがとうございます。質問します。"),
      speech(2, "鈴木総務課長"),
    ];
    expect(resolveQuestioners(speeches, [1, 2])).toEqual(["山太郎"]);
  });

  it("副委員長が意見を述べたときは、その人にする", () => {
    const speeches = [
      speech(1, "佐藤花子副委員長", "最後に一言、私から申し上げます。"),
    ];
    expect(resolveQuestioners(speeches, [1])).toEqual(["佐藤花子"]);
  });

  it("委員長が指名しただけ・途中で発言しただけなら、委員長にしない", () => {
    const speeches = [
      speech(1, "佐藤花子委員長", "鈴木総務課長。"),
      speech(2, "鈴木総務課長"),
      speech(3, "佐藤花子委員長", "ただいまの答弁を補足してください。"),
    ];
    expect(resolveQuestioners(speeches, [1, 2])).toEqual([]);
    expect(resolveQuestioners(speeches, [2, 3])).toEqual([]);
  });

  it("「、どうぞ」つきの指名も、委員長の質問とみなさない", () => {
    const speeches = [
      speech(1, "佐藤花子委員長", "鈴木総務課長、どうぞ。"),
      speech(2, "鈴木総務課長"),
    ];
    expect(resolveQuestioners(speeches, [1, 2])).toEqual([]);
  });

  it("副委員長の短い意見は、指名とみなさない", () => {
    const speeches = [
      speech(1, "佐藤花子副委員長", "支援の継続を要望します。"),
    ];
    expect(resolveQuestioners(speeches, [1])).toEqual(["佐藤花子"]);
  });

  it("副委員長の質問に提案者の議員が答えたときは、副委員長だけにする", () => {
    const speeches = [
      speech(1, "佐藤花子副委員長", "提案の理由を伺います。"),
      speech(2, "山田太郎議員"),
    ];
    expect(resolveQuestioners(speeches, [1, 2])).toEqual(["佐藤花子"]);
  });

  it("発言者が分からない・番号がないときは空を返す", () => {
    expect(resolveQuestioners([speech(1, null)], [1, 99])).toEqual([]);
  });
});
