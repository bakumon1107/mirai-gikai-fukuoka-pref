import type { HyakujoInterview } from "../../types";
import { TVQ_INTERVIEW_SOURCE } from "./common";

const HATANAKA_KAWASAKI_VIDEO = {
  videoSource: TVQ_INTERVIEW_SOURCE,
  videoUrl: "https://www.youtube.com/watch?v=cl1m6y36apg",
  duration: "12分7秒",
} as const;

const HATANAKA_KAWASAKI_NOTE =
  "畑中氏と川崎氏が並んで受けた取材です。字幕に話者の表示がないため、呼びかけや発言の内容から2人の発言を分けました。";

export const INTERVIEWS_09_1221: readonly HyakujoInterview[] = [
  {
    id: "interview-1221-inoue",
    speaker: "井上順吾 県議",
    role: "元議長",
    headline:
      "300万円を原口氏が「全く知らない」のは「不思議だな」、税の申告は「気が回ってなかった」",
    videoSource: TVQ_INTERVIEW_SOURCE,
    videoUrl: "https://www.youtube.com/watch?v=ZloJhoT6RT4",
    duration: "9分24秒",
    points: [
      {
        at: "00:01:20",
        tag: "conflict",
        text: "300万円について原口剣生県議に「知らん」と言われたことを巡り、全く知らないというのは「不思議だな」と思うと述べた。原口氏は現物を見ていないのでそう言ったのだと思うとし、報告はあっただろうという見方を示した。",
      },
      {
        at: "00:05:20",
        text: "県民の信頼を失い不信感を与えたとして、「当事者として」「福岡県議会議員の一人として」おわびしなければいけないと述べ、真相解明を求めた。",
      },
      {
        at: "00:06:20",
        tag: "new",
        text: "300万円に政治資金という認識はなく、会派に役立ててもらうための「提供」だと説明。それなら贈与税などの申告はしたのかと問われ、当時は「そういうことまで気が回ってなかった」と答えた。",
      },
      {
        at: "00:07:40",
        text: "会費を払っていた可能性を問われ「否定できない」「わからない」と答えた。会派で払っていたと理解していたが、詳しく聞かれて、どうだったかと感じたと述べた。",
      },
    ],
  },
  {
    id: "interview-1221-hatanaka",
    speaker: "畑中茂広 元県議",
    role: "元副議長",
    headline:
      "500万円の記憶が途切れた理由は「自分では分からん」、訂正を求める文書は2人から",
    ...HATANAKA_KAWASAKI_VIDEO,
    points: [
      {
        at: "00:00:20",
        tag: "new",
        text: "発言の訂正や撤回を求めて届いた文書の差出人は、一般の人ではなく議員の関係者だと説明。現職か元職かは明らかにしなかった。",
      },
      {
        at: "00:03:00",
        text: "500万円が慣例だと考えた経緯を問われ、会派の部屋での会話で、お金がかかったという話は聞いたが、具体的に500万円という話だったかは分からないという趣旨の説明をした。",
      },
      {
        at: "00:06:00",
        text: "500万円を置いた後の記憶がない理由は「自分では分からん」と回答。当時は公用車で迎えが来て、着くとすぐ予定に追われる毎日で、その中で失念したのだと思うと述べた。",
      },
      {
        at: "00:11:00",
        text: "文書は文面も含めて百条委員会に提出するとし、差出人の名前を明らかにするのは委員会の仕事だと説明。2通は2人からのものだと述べた。",
      },
    ],
    note: HATANAKA_KAWASAKI_NOTE,
  },
  {
    id: "interview-1221-kawasaki",
    speaker: "川崎俊丸 元県議",
    headline:
      "「この機会に」全てを明らかにし、うみを出し切るまで徹底してほしい",
    ...HATANAKA_KAWASAKI_VIDEO,
    points: [
      {
        at: "00:01:40",
        text: "議員だった時に体験したことと知り得たことを証言したと述べた。",
      },
      {
        at: "00:02:20",
        text: "「この機会に」全てを明らかにして真相を解明し、県民から見てうみを出し切ったと言えるところまで徹底してほしいと求めた。",
      },
      {
        at: "00:08:40",
        text: "自分は、具体的にお金を準備したり持っていったりするところまではいかなかったと説明した。",
      },
    ],
    note: HATANAKA_KAWASAKI_NOTE,
  },
  {
    id: "interview-1221-niimura",
    speaker: "新村雅彦 元県議",
    role: "元副議長",
    headline:
      "吉村氏・蔵内氏との食い違いは「自分の非を認めないということではないですか」",
    videoSource: TVQ_INTERVIEW_SOURCE,
    videoUrl: "https://www.youtube.com/watch?v=x-zESVV4VAA",
    duration: "1分38秒",
    points: [
      {
        at: "00:00:00",
        text: "証言を終えた受け止めを問われ、知っていることを全て申し上げただけだと答えた。",
      },
      {
        at: "00:00:20",
        tag: "conflict",
        text: "吉村敏男氏が指示を否定していることについて、自分は事実を述べたと思っていると反論。食い違う理由は「自分の非を認めないということではないですか」との見方を示した。",
      },
      {
        at: "00:01:00",
        tag: "conflict",
        text: "蔵内勇夫前議長が受け取りを否定していることについても「同じじゃないですか」と述べた。",
      },
    ],
    note: "食い違いの理由は新村氏の見方です。吉村氏は指示を、蔵内氏は受け取りを否定しています。",
  },
];
