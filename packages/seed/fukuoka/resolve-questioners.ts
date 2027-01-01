import {
  classifySpeaker,
  type Speech,
  splitSpeakerLabel,
} from "./parse-committee-minutes";

/** 「大谷こども未来課長。」「山田太郎委員、どうぞ。」のように、次の発言者を指名しただけの発言 */
const NAME_CALL_RE =
  /^[^\n、。]{1,30}(課長|部長|局長|次長|室長|所長|本部長|教育長|理事|参事|監|書記|知事|委員|議員)(、?どうぞ)?。?$/;

/**
 * 発言者ラベルを返す。
 * 以前に取り込んだデータには「堀」＋本文「大助委員　…」のように氏名が分断された
 * ものが残っているため、本文の先頭とつないで復元する。
 */
function fullLabel(speech: Speech): string | null {
  if (!speech.speakerLabel) return null;
  return splitSpeakerLabel(`◯${speech.speakerLabel}　${speech.text}`)
    .speakerLabel;
}

/** 「堀大助委員」「佐藤楓副委員長」から役職を除いて氏名にする */
function toName(label: string): string {
  return label.replace(/(副委員長|委員長|委員|議員)$/, "");
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

/**
 * 主な質疑の根拠の発言から、質問・意見を述べた議員の氏名を求める。
 *
 * - 「〇〇委員」がいれば、その全員（提案者として答える「〇〇議員」は除く）
 * - いなければ、指名だけの発言を除いた最初の発言が委員長・副委員長か議員のときだけ、
 *   その人にする（あとの発言は答弁や議事の進行とみなす）
 * - 確かめられないときは空にする
 */
export function resolveQuestioners(
  speeches: Speech[],
  sourceVoiceNos: number[]
): string[] {
  const byVoiceNo = new Map(speeches.map((s) => [s.voiceNo, s]));
  const sources = sourceVoiceNos.flatMap((voiceNo) => {
    const speech = byVoiceNo.get(voiceNo);
    const label = speech && fullLabel(speech);
    return label ? [{ label, text: speech.text.trim() }] : [];
  });

  const committeeMembers = sources
    .map((s) => s.label)
    .filter(
      (label) => classifySpeaker(label) === "member" && label.endsWith("委員")
    );
  if (committeeMembers.length > 0) return unique(committeeMembers.map(toName));

  const first = sources.find(
    (s) =>
      classifySpeaker(s.label) !== "chairperson" || !NAME_CALL_RE.test(s.text)
  );
  return first && classifySpeaker(first.label) !== "executive"
    ? [toName(first.label)]
    : [];
}
