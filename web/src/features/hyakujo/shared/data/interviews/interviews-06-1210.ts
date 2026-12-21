import type { HyakujoInterview } from "../../types";
import { TVQ_INTERVIEW_SOURCE } from "./common";

export const INTERVIEWS_06_1210: readonly HyakujoInterview[] = [
  {
    id: "interview-1210-yoshimatsu",
    speaker: "吉松源昭 県議",
    headline:
      "「間違いなく金銭は私は渡してます」と改めて主張、告発は「私の罪滅ぼし」",
    videoSource: TVQ_INTERVIEW_SOURCE,
    videoUrl: "https://www.youtube.com/watch?v=kdWbdL93dks",
    duration: "17分16秒",
    points: [
      {
        at: "00:00:20",
        tag: "conflict",
        text: "金銭授受の有無を改めて問われ「間違いなく金銭は私は渡してます」と答えた。授受を否定した中尾正幸元県議の証言については「呆れました」と述べた。",
      },
      {
        at: "00:02:40",
        tag: "conflict",
        text: "中尾氏は、現金の受け渡しの約束を取り消す電話を吉松氏にかけたと証言している。吉松氏は、かかってきていない電話の証拠は自分からは出せないとし、中尾氏が出せるなら出してほしいと述べた。",
      },
      {
        at: "00:04:00",
        text: "県議に復帰した後、自民党の会派に戻れなかった時のことを説明。お金を持っていかないと戻してくれないのだと自分は受け取ったが、「お金を持ってこいとは言われていません」とも述べ、あくまで自分の受け止めだとした。",
      },
      {
        at: "00:05:40",
        tag: "new",
        text: "金銭の要求は「脅迫だったと思ってます」と述べた。今年7月の告発時に脅迫罪で訴えられないか弁護士に相談したが、この証拠では難しいと言われ断念したと説明した。",
      },
      {
        at: "00:06:40",
        text: "金銭を渡した側としての責任を問われ、授受を告発して明らかにし、終わりにすることが「私の罪滅ぼしだと思っています」と答えた。",
      },
    ],
  },
];
