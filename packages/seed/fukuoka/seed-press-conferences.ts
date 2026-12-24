/**
 * seed-press-conferences.ts
 *
 * 福岡県知事定例記者会見データをDBに投入する。
 *
 * 使い方:
 *   tsx --env-file=../../.env fukuoka/seed-press-conferences.ts
 */

import { createAdminClient } from "../shared/helper";

type TurnInput = {
  speaker: "governor" | "reporter" | "secretariat";
  speaker_name: string | null;
  content: string;
};

type ItemInput = {
  item_type: "announcement" | "qa";
  order_index: number;
  title: string;
  summary: string | null;
  material_url?: string | null;
  detail?: string | null;
  turns: TurnInput[];
};

type PressConferenceInput = {
  slug: string;
  title: string;
  held_at: string;
  youtube_url: string | null;
  status: "published";
  items: ItemInput[];
};

const pressConferences: PressConferenceInput[] = [
  {
    slug: "2026-05-12",
    title: "令和8年5月 知事定例記者会見",
    held_at: "2026-05-12",
    youtube_url: null,
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "「よかパパ料理・育児セミナー」を開催します",
        summary:
          "育休取得予定または子育て中の男性を対象に「よかパパ料理・育児セミナー」を開催。ママが「パパにやってほしい家事」第1位は料理だが、パパの料理実施率（46.2%）とママの認識（31.1%）にズレがある。セミナーではワンパン料理・取り分け離乳食・育児ワークを実施。県内15地域で順次開催、参加費無料（6月27日〜7月5日の日程決定）。知事も7月4日のももち文化センターでの料理教室に参加予定。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/286569.pdf",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 1,
        title: "育児研修の具体的内容",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "育児研修について、具体的にどういう知識が習得できるのか教えてください。",
          },
          {
            speaker: "secretariat",
            speaker_name: "子育て支援課",
            content:
              "参加者が自分の性格で気になる点を含めてブレインストーミングし、「ママがイラッとするシチュエーション」を具体的に理解した上で、対応方法を学ぶ形式を採用しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 2,
        title: "県が男性育児を推進する必要性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "産院や民間団体でも同様のセミナーを実施していますが、県が推進する必要性は何ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "少子化対策として、ワンオペでは女性が活躍できません。男女がパートナーとして「とも家事、とも育児」を行うことが重要です。育休取得率の上昇を目指していますが、「取るだけ育休」では意味がない。実際のスキル習得を通じて、育休の実質化を図る必要があります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 3,
        title: "男性育休取得率と目標値",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "県内企業の育休取得率は具体的に何%ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "県の調査では現在49.5%です。1ヶ月以上の取得は58.1%。前年度は50%を超えていたため若干下降しましたが、基調としては上昇傾向にあります。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "目標値は何%ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "令和11年度で85%を目標としています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "九州新幹線西九州ルートと南ルート",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "佐賀県知事が南ルート（佐賀空港周辺含む）での環境評価を要望したとの報道がありますが、知事のお考えは。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "佐賀県に確認したところ、特定ルートを要求したわけではなく、広く幅を持った議論を求めたとの回答でした。国交省事務次官は南ルートについて「軟弱地盤で施工困難かつ事業費が高額化する」と指摘しています。福岡県を経由するルートであれば本県にも大きな負担が生じるため、南ルートが検討されるなら本県の意向確認が必要と考えています。現時点では佐賀県・国交省からの連絡はありません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "部課長会パーティー券購入問題の調査状況",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "ヒアリングの実施状況と今後の通知・研修の予定を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "地方公務員法や政治資金規正法との適合性について調査中です。対象者が多いため完了まで時間を要する見込みですが、ヒアリング完了を待たずに一定の方向性が見えれば、5月中に総務部長通知を発出する予定です。併せて職階別研修で徹底を図る方針です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "イラン情勢への県の対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "現在の影響と今後の対応策を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "経済活動全般に徐々に影響が出始めています。相談窓口に10件程度の相談が寄せられており、資金繰り対策として「低利の緊急経済対策資金」を案内しています。5月1日には価格転嫁の無料相談窓口を開設し、公共工事では単品スライド条項を適切に適用中です。国の動向を注視しながら、商工団体などの声を把握し臨機応変に対応していきます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "副首都構想のプロジェクトチーム進捗",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "法案成立を目指すなか、県の検討状況を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "現在法案骨子段階で、与党・国会審議を見守る必要があります。前進点として「特別区設置が必須でなく、県と市の連携協約で代替可能」と判明しました。「東京一極集中の是正」「多極分散型経済圏の構築」を狙いとして、高島福岡市長、武内北九州市長と「3者で一緒に取りに行く」と意思確認済みです。県がイニシアチブを取ることが重要で、具体的な連携協約の内容は法案化プロセスを見守りながら検討します。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "九州新幹線南ルート検討時の県の意向表明",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "南ルート検討の際に県の意向を確認すべきとの発言は、佐賀県や国交省に伝えていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "未伝達です。今日ここで初めて話しました。ただし、福岡県内での環境アセス実施となれば当然県にも事前連絡があると考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "副首都構想の申請主体と3者協議",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "申請は県が核となるのですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "現在の法案骨子では「道府県が対象」となっているため、県が主体となります。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "北九州市、福岡市と何回協議を重ねましたか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "3人の直接面談は昨年11月の政府予算要望時が主ですが、電話などでの個別協議は随時実施しています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "連携協約の具体的内容の検討は進んでいますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "大阪府の事例を参考に勉強中ですが、それが必ずしも法案になるとは限りません。国案が固まった後、より詳しく話し合う予定です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "令和8年度市場公募債の発行戦略",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "中東情勢による金利上昇を背景に、令和8年度の市場公募債発行方針は。20年債・5年債・10年債の各年限別発行額と、フレックス枠の活用方針、知事から財政課への指示内容を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "不安定な金利環境を踏まえ、20年債の固定発行は予定せず、5年債・10年債の固定年限発行を昨年比減額し、フレックス枠を全体の約64%に増額して金利動向に対応します。4月6日に10年国債が27年ぶりに2.4%超となったため、直ちに財政課に「可能な限り前倒し発行」を指示しました。4月債は当初計画（5年債100億円・10年債100億円）を大幅に上回る実績（5年債300億円・10年債400億円）となり、5月にはグリーンボンド200億円発行予定です。今後も日銀会合動向やマーケットニーズを見極め機動的に対応します。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "バス事故を踏まえた県立学校への安全対策",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "磐越自動車道のマイクロバス事故を踏まえ、県内の対策について教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "生徒の安全・生命保護が最優先です。教育委員会と連携し、貸切バス使用時は基本を公共交通機関利用とし、やむを得ない場合は国交省ガイドに準拠して安全性を確認するよう指導しています。また学校ベースの貸切バスについては学校長判断のもと、教員または保護者の引率・保険契約確認・運転者の違反歴確認・保護者承諾・天候確認を実施するよう対応しています。4月8日午前に県立学校長にメールで注意喚起を実施しました。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "県立学校のバス使用実態調査",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "新潟県は実態調査を実施していますが、福岡県の状況は。",
          },
          {
            speaker: "secretariat",
            speaker_name: "体育スポーツ健康課",
            content:
              "緊急調査を実施しました。昨年度実績は、貸切バス使用：2,454件、自校バスや保護者会等バス使用：1,143件でした。件数の多寡については比較対象がないため「多い」とは評価しておらず、県立全体で毎年同規模の遠征・大会参加が行われていると認識しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "マイクロバス運転者対策",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "ドライバーの問題点や改善策の検討状況を教えてください。",
          },
          {
            speaker: "secretariat",
            speaker_name: "体育スポーツ健康課",
            content:
              "現段階で注意喚起を実施中です。国も通知発出予定との報道があり、それを踏まえた県教委の新通知発出を検討する予定です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "副首都構想と規制緩和・税制優遇への期待",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content:
              "東京一極集中是正に向けた規制緩和や税制優遇に期待しているのですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "もちろんです。企業が福岡に本社機能を移すには「経済的合理性」が必要で、規制緩和・税制優遇・その他支援策が必須です。首都中枢機能代替地域と異なり、副首都指定ではこれらの手当てが手厚くなると期待しており、副首都指定に手を挙げる大きな意味があります。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-06-01",
    title: "令和8年6月 知事定例記者会見",
    held_at: "2026-06-01",
    youtube_url: null,
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "スポーツフェスタの統合・リニューアル",
        summary:
          "4つの競技大会を「スポーツフェスタ」として統合し、年齢や障がいの有無に関わらず参加できるインクルーシブな大会へ刷新。6月28日に県営天神中央公園でオープニングフェスを開催予定。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/288908.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "ハワイ州訪問報告（姉妹提携45周年）",
        summary:
          "5月20〜22日、米国ハワイ州を訪問。4月に逝去したアリヨシ元知事への弔意を表明。グリーン知事とワンヘルス推進について議論するとともに、県産農林水産物PR試食会を開催した。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/288909.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "物価高対応福岡県子育て応援金の支給開始",
        summary:
          "物価高対応として子ども1人につき1万円を支給する「物価高対応福岡県子育て応援金」の配布を本日開始。原則申請不要。県職員が電話で案内することはないため、そのような電話は詐欺と注意喚起した。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 3,
        title: "海外活動に関する契約手続きの改善通知",
        summary:
          "海外活動に関わる契約は原則競争入札とし、透明性・公平性・競争性を確保する通知を発出。プロポーザル方式採用時はホームページで公表。これまでの慣例を改善し、6月1日以降の契約から適用。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/288950.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 4,
        title: "部課長会パーティー券問題への服務規律対応",
        summary:
          "部課長会による政治資金パーティー券購入補助の報道を受け、服務規律確保について通達を発出。内部統制室に相談窓口を設置し、職員への不当な働きかけからの保護を強化。再発時は懲戒処分対象とする。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/288913.pdf",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "ハワイ視察の県議参加見合わせと影響",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "ハワイ視察について、県議会議員の随行予定が体調不良で見合わせになったが、日程変更はあったか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今回は視察ではなく事業目的がある。ワンヘルスがパネルディスカッションのテーマで私がパネラーになるため、県議会にご同行していただけるか尋ねたが見合わせるとのこと。訪問の事業内容や行程に変更はない。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "議員が参加しないことの影響はあったか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "ハワイ大学とのワンヘルス交流などで意見交換ができたかもしれないが、主たる目的において支障は生じなかった。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "海外視察への県議参加の意義と今後の方針",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "海外視察における県議会参加の意義とは何か。議員不参加でも事業完遂できるなら、今後も要請するのか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "共同実施主体として議会がいない場合は問題がある。ただ県が主体の施策について議会に理解してもらい協力を得るため同行いただく場合、議会が来なくても事業遂行には支障がない。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "ワンヘルス推進海外活動の県民メリット",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "県民の税金を使うワンヘルス推進で、海外活動の県民メリットは何か。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "ワンヘルスはワンワールド・ワンヘルス。感染症や気候変動などは福岡県のみでは解決できない。発信し成果を県に持ち帰り県民と共に取り組みを進めるのが効果。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "海外活動の契約手続きの問題点と改善内容",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "これまでの契約手続きの問題点と改善内容を説明してほしい。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "すべてが随意契約で競争性が担保されていなかった。今回は法令原則に立ち返り、競争入札で公平性・透明性・競争性を確保する。ルール明確化で職員の判断が容易になる。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "随意契約での固定業者問題と金額の妥当性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "随意契約での固定業者との繰り返し契約や宿泊施設の高額性について、適切だったか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "これまでも複数業者による見積もり合わせや個別契約で経費抑制の工夫があった。必要以上に高額な支出にはなっていないと考えるが、今後は原則競争入札で契約業者を決定する。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "海外活動契約改善の対象範囲と過去の問題認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "契約手続き改善は県議会だけでなく県の海外視察にも適用されるのか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "もちろんです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "県の海外活動契約について、これまで問題はあったと思うか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "皆様も疑問に思われている点があったと思う。違法ではないが疑念を招く。ルール明確化で隙間をなくす。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "契約後の過剰増額変更の常態化",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "NHK",
            content: "契約後に最大10倍の増額が常態化していたが、今後改められるのか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全くそのとおり。過度な増額は問題。当初契約の段階で正確に予算を計上すべき。変更契約が必要な場合はあるが、予見可能な増額を当初少額契約するのは不誠実。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "競争入札による費用抑制効果",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "競争入札により実質的な金額抑制効果が期待できるのか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "公共事業で業者を過度に叩いてはならない。業者の工夫や力量の中で利益確保しつつ効率的提案をする。競争入札で実現可能。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "部課長会パーティー券問題の受け止めと職員意識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "中間報告で法令上問題なく、職員が慣例として参加し業務活用意識を持っていたとのことだが、議会との関係悪化懸念や忖度があった点の受け止めは。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "長年の議会関係の中で、議案・予算の認可を得たいという思いから、議会との関係を誤ると困るという漠然とした不安が職員意識に澱のようにあった。今回の指摘で気づきを得た。ルールと取り組みで意識は変えられる。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "相談窓口の対象範囲と政治活動の自由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "相談窓口は県議からの圧力も対象か。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そう。あらゆる方からの圧力・働きかけに対し、職員個人が悩まないよう窓口を設置する。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "パーティー参加自体を規制していない理由は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "憲法で認められた政治信条の自由がある。ただ組織的に行われてはならない。個人の政治信条の自由と組織的行為は分けて考えるべき。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "議長交代時の再発防止措置",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "業務活用意識を持った職員が半数以上いたとのこと。議長が招待をやめるとしたが、議長交代時の再発懸念をどう担保するか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "議会側は招待を慎むと表明。我々執行部は毅然とした態度を取るべき。相談窓口で職員を守る。パーティー参加有無で処遇に影響は無いことを周知する。再発時は懲戒処分対象。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "政治家会合費支出全面禁止の思い",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "すべての親睦会で政治家会合費支出を禁じるのは踏み込んだ対応だが、その思いは。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "長きにわたる澱を一掃するため明快な対策を講じた。必要な対応。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "相談窓口の形骸化防止と議会との申し合わせ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "相談窓口の形骸化懸念について、また議会側との書類による申し合わせは。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "形骸化はあってはならず、非違行為認定時は厳格対応・懲戒処分をする。議会側は各会派で申し合わせ予定。我々は毅然とした態度で対応。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "議会側のパーティー券販売問題の検証",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "中間報告で議会側の問題点への言及がない。議会側のパーティー券大量販売の問題検証予定は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "議会は親睦目的で案内したのだろう。ただ受けるかは県側の問題。議長も「買うか買わないかは県側」と述べた。議会は招待をやめると適切判断。我々は毅然対応する。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "パーティー券代充当開始時期の原因究明",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "パーティー券代充当が始まった時期など原因究明にはOBへの聞き取りが必要では。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content:
              "現役職員に聞き取り中。総務部が終わり、今後他部の調査を実施。現時点ではOB聞き取りより現役職員への聴取を優先して考えている。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "議会・執行部の適切な緊張関係構築",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content:
              "議会・執行部の関係悪化懸念から生じた長年の問題だが、適切な緊張関係構築をどう実現するか。議会側への要求は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "二元代表制は両者が独立。時にはぶつかるべき。ただ県民福祉向上には目指す方向が同じで力を合わせた建設的議論が重要。信頼と適切な緊張関係が必要。慣例・慣行の見直しで構築する。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "県議会取材規制素案の白紙撤回と取材制止問題",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "県議会の取材規制素案が白紙撤回されたことの受け止めは。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "県民の知る権利が最優先。報道の自由は県民の知る権利を守るためにある。素案撤回は適切判断。議会運営委でメディアと意見交換する対応を支持。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "世界獣医師大会での議長取材時に議会事務局職員が制止した件について。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "詳細未承知。他者に迷惑や危険がない限り取材妨害は好ましくない。誰が何をしたか不明だが驚いている。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "中東情勢による県内経済影響と対応方針",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "中東情勢による県内への影響と対応方針は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "中東緊迫化・長期化懸念で資材在庫確保が目詰まり原因となっている。資材価格上昇・入荷遅延で中小企業経営が苦しい。国補正予算を見極めつつ、県補正予算を編成し本議会中に追加提案したい。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-07-14",
    title: "令和8年7月 知事定例記者会見",
    held_at: "2026-07-14",
    youtube_url: "https://www.youtube.com/watch?v=6q5eNQv3xIc",
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title:
          "奨学金の代理返還等を行う中小企業への補助金の申請受付を本日から開始します",
        summary:
          "従業員に代わって奨学金を返還（代理返還）する、または返還支援の手当を支給する県内本店の中小企業に対し、経費の2分の1・年間上限50万円を補助する制度を創設し、7月14日から12月28日まで申請を受け付ける。人手不足が深刻化するなか、代理返還は「優秀な人材の確保・定着につながった」「社員を大切にする企業というイメージが向上した」といった効果が報告される一方、物価高騰下でコスト負担から導入に踏み切れない企業もあることを踏まえた支援。あわせて特設サイト「FUKUOKA中小企業若手人材確保・定着応援ナビ」を同日開設し、制度解説・申請方法や導入企業の一覧を掲載する。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/293114.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "講師謝金に関する調査結果及び執行基準について",
        summary:
          "講師謝金の事務処理に問題があったとの報道を受け、令和3〜7年度の5年間・全庁5,777件を調査し、89件に問題があったと判断した。内訳は、合意済みの謝金額に合わせるため時間数を調整して積算していたものが44件、講師に確認せず推測で時間数を設定していたものが45件。担当者の事務処理の稚拙さだけでなく、決裁した所属長・組織が問題意識を持たなかったこと、県として謝金額決定のルールが明文化されていなかったことを反省点として挙げた。本日付で全所属に総務部長通知を発出し、(1)予算単価表に基づく時間単価×所要時間（事前打ち合わせ・資料作成時間も、必ず講師本人に実態を聞き取った上で算入可）を原則とし、(2)これによりがたい場合は講師の所属事務所・企業等が定める額、または同程度の知識経験を有する方が他団体で受け取っている謝金額のいずれかをもとに協議して決定する、という基準を明示。決定の経緯を会計書類に明記し、情報公開の対象として公表する。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/293115.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "海外活動に関する経費の内訳について",
        summary:
          "7月2日に発表した海外活動の実施基準を厳格に守るため、今後は議会・教育庁・県警察を含むすべての海外活動について、財政課を経由して総務部長の決裁を受けることとする。知事就任以来5年間の海外活動23件すべての経費内訳を、行程表を添えて会見後12時をめどに提供し、夕刻に担当部局が説明する。行程表のとおり視察目的の出張はほぼなく、会議・覚書締結・県産品宣伝・観光誘客などの事業活動が目的だったとしつつ、出張先で慣例的にグレードの高い部屋に宿泊したケースがあったことを反省点として挙げた（昨年10月に知事・議長・議員も職員と同程度の部屋とするよう指示済み）。海外出張経費については第三者による評価を受ける方針で、現在有識者を選定中。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 3,
        title: "県議会との関係をめぐる慣例の見直し指示",
        summary:
          "7月9日、全部長・教育長に県警本部等もオブザーバーとして加え、議会との関係における慣例の見直しを指示した。具体的には、(1)常任委員会開会前の幹部職員による委員への挨拶回りは部長1人が正副委員長のみに伺う形に限定、(2)委員入室時に執行部職員が起立して挨拶する慣習は禁止、(3)委員会閉会後に委員の退出を待って留まる・廊下で見送るような対応をやめ速やかに業務に戻る、(4)知事・議長を問わず駐車場までの出迎え・見送りは行わず案内要員のみ配置、(5)議員との面会は必ずアポイントを取る、(6)議員を「先生」と呼ぶ呼称をやめ「委員長」「○○議員」と職名で呼ぶ、を挙げた。部課長会によるパーティー券購入問題、議会での質問の横流し・質問作成への職員関与の問題はいずれも調査中で、結果が出次第公表する。「議長・副議長ポストを巡る金銭授受疑惑に目を奪われ、我々に問われている問題が何一つ解消していないことを忘れてはならない」とし、数十年来の悪しき慣例と決別し、忖度やおもねりを排除した真に対等な関係のもとで県政を進めると表明した。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "講師謝金89件のうちワンヘルス関連の件数と忖度の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "89件には5月18日に発表されたワンヘルス総合推進課の例も含まれますか。また、そのうちワンヘルス関係は何件でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "含まれます。私の記憶では42件です。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "89件中、42件がワンヘルス総合推進課の講師謝金でした。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "半数近くがワンヘルス総合推進課だったことについて、ワンヘルスの普及に力を入れる藏内議長に忖度したのではないかとの指摘も出ていますが、知事の認識は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "ワンヘルスは国の骨太の方針にも打ち込まれた重要な政策であり、私も推進しています。ただ、政策の問題と様々な事象は切り離す必要があります。そう言いながらも、事業を行う上で忖度はなかったのかと疑いを持たれていることは極めて残念であり、今後もそういうことがあってはなりません。今回の内容では藏内氏に10万円を支払っていますが、国内外の研究者が集う学会等で教授やそれと同等の方に10万円の謝金が払われている例や、医療関係団体がインターネット上で公表している講師謝金を参考に額を定めたと説明を受けており、藏内氏だから10万円だったとは思っていません。ただ、3万円であれ10万円であれ、なぜその額なのか決定の経緯・考え方が会計書類に残されていなければならない。それがなく時間で調整して金額にすり合わせているとみなされることが疑念を招くもとであり、今後一切なくしていきます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "謝金額自体は適切だったのかという認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "89件すべてが必要以上に高くなっていたのではなく、額自体は適切だったが手続に問題があったという認識でよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そうですね。先ほど2つに分けて申しましたが、いずれも謝金の額として極端に過大であったということはないと見ています。手続、事務処理等において問題があったと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "総務部長通知で新たに明文化された内容",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "5月18日のレクでは、基準額での講演が難しい場合は過去の同様の講演の謝礼金などをもとに協議できるという例外規定は既にあったが、その手続を怠ったという説明でした。今回の総務部長通知でどこが明文化され、何が変わったのですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "まず予算単価をもとに予算計上していますから、(1)が原則であることを明確にしました。その上で、これによりがたいのはどういう場合か、そのときに何を参考にするのかが分かりづらかった。「福岡県で、同じ部・同じ課が何年もこの金額でやってきたから今回もこれでいく」というのは何の根拠にもなりません。民間企業を含め他団体で講演を行った事例をきちんと調べて判断しなさい、ということです。単なる前例踏襲では、そもそものところが間違っていたのではないかということがありますから、これは駄目だということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "講師謝金の調査結果公表が当初予定より遅れた理由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "当初は5月22日までに全庁調査を終えて公表する説明だったかと思いますが、このタイミングでの発表になった理由を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "5,777件という相当の件数があり、本庁・出先機関も含めて全ての会計書類を見て中身を分析する必要がありました。その分析評価にかなり時間がかかりましたが、極力早くということで、6月議会後初めての会見となる今回披露させていただきました。担当した財政課や各部局の職員もかなり大変な作業だったと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "海外活動経費の資料の構成",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "海外活動について、現時点でまだ発表されていない件数の総額など、出せるものはありますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "広報課",
            content: "書類は後ほどお配りしますので、それまでお待ちください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今、最終確認をしています。資料は大きく3つのカテゴリーに分けています。1つ目は職員個人に支給される旅費（交通費・宿泊費を含む）がいくらであったか。2つ目は車両の借り上げ、通訳の提供、場合によっては添乗員など、各種支援業務の委託料がいくらであったか。3つ目は、例えばボストン・ニューヨークであれば総領事館でのバイオ関連ピッチイベントや交流会、MIT訪問、モデルナ本社訪問、八女茶を扱う茶商との商談、トップクラスのシェフを集めた県産品PRなど、何をやったかを行程表に合わせて、それぞれいくらかかったかをお示しします。この形で23件すべてを提示します。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "概要を知事会見で説明し詳細は後ほどブリーフィングでというのは分かりますが、概要も言えずこれからブリーフィングしますでは、知事会見と同じ日に説明いただく意味がなくなってしまうと思います。苦言としてお伝えします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "分かりました。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "海外活動経費の金額に対する受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "単なる視察ではなく様々な目的があるから特段高かったわけではないという認識なのか、反省する部分もあるという認識なのか、受け止めをお願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全体として相当な事業を組み込んでおり、ぼーっと視察で回っているものはありませんから、それぞれに事業費がかかっています。1ドル162円の世界ですから、海外での会場や車両の借り上げなどの事業費はそこを見なければならず、特段異常に高いものはないと思っています。ただ、私自身の反省として、慣例といえどグレードの高い部屋に泊まっていたことがあり、昨年から改めましたが、改めて反省しています。今後の海外出張については、県議会であれ教育委員会であれ、すべて総務部長の承認・決裁を得るチェックを入れます。今までそれがなく所属の中だけで完結していました。基準を厳格に守るためには庁内でチェックする体制が必要だということで、財政課と総務部長でその仕組みをつくります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "これまでの執行部と県議会の関係は対等だったのか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "「執行部と県議会を真に対等な関係に」との言葉は、裏を返せばこれまでの関係は対等ではなかったと受け止めているということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "二元代表制の中で、知事及び知事部局と議会は仕組み上は対等です。ただ、様々なことが引き起こっている中で、仕事をするのは人間ですから、議員に対する意識が少し対等ではなかったところがあると思っています。それを忖度と言うのか、おもねると言うのか、それぞれ見ていかなければなりませんが、全てが忖度とは言えないとも思います。特に超少数与党であった奥田県政の頃から、議案や予算を通さなければならない一方で本会議や委員会がたびたび止まり議会審議が円滑に行われない、そういう中で議会・議員にお願いをするという行動が生まれ、長年にわたって根づいてしまった。これを今回一掃します。そこで初めて対等な関係となり、ちゃんとした議論をしていけばいいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "海外活動の実施基準を設ける必要性と議会への同行要請の見直し",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "これまでの海外活動に特段高いものはなく、引っかかるのは知事の部屋のグレードだけだったとすると、県職員まで含めて基準をつくる必要はどこにあるのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今回大きくやり方を変えたのは、県議会への同行・参加要請です。歴代知事の時代から、事業の現場を見てもらい政策への理解を深めてもらう目的で参加要請が行われてきましたが、議会は自律的に判断できるわけで、事業は予算の段階で明らかにしていますから、調査が必要と判断されれば議会が自ら調査権を行使されればよい。よって議会への同行参加要請はしないことといたしました。県人会や友好都市との周年行事についても、議会は議会で相手の議会と友好提携しており、県人会からも議長宛て・知事宛てにそれぞれ招聘状が届いているのに、なぜ我々から議会に参加要請をするのか。この必要はないと判断してやめます。また周年行事への参加についてもルールがなかったため、我々から訪問するのは10年に1回とすることを定め、回数もかなり少なくなりました。必要最小限の経費で海外活動の効果を上げていけるよう工夫し、努力していきます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "議長の公務外活動への県職員の随行は適正だったか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "昨年11月にバンコクで開催されたアジア獣医師会の会議の交流会に議長が出席し、県職員が随行した事案がありました。FOFからの随行依頼を県が受けた形ですが、県職員が議長の公務外のことに随行するのは他に例がなく、職務専念義務違反に当たらないのか疑問です。随行させた理由と、職務として適正だったのか教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "具体的なケースは手元にありませんが、一般論で申しますと、国や自治体に限らず団体等から応援要請があり、県職員や各課の知見・経験を生かして支援してほしいという要請が県行政にとっても有益と判断される場合には、職員を応援させることはあると思います。ただし実費は出張依頼をしてきた団体が負担すべきです。このケースについてどう判断したのかは、改めて説明させていただきます。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "担当課からは、ワンヘルスの推進につながることと、その後の日程を円滑にこなすためのアテンドが必要だったと聞いています。しかし当該職員の所属はワンヘルス推進課ではなく、ワンヘルスの応援なら担当課の職員が行くべきですし、後の日程は議長の私用ですから県職員がアテンドする必要はないのではないですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "出張依頼に応じて派遣したということですから、そのときの判断があったのだとは思いますが、そこは詳細に確認する必要があります。担当課の職員といっても知見や経験は様々ですから、その方に行っていただく必要があったことについてどういう判断だったのか、もう一度確認してお答えします。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "今後も藏内議長から公務外での県職員の随行要請があった場合、随行させる可能性はあるという認識ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "藏内議長だから、藏内氏だからと特定して考えるものではありません。誰であれ要請があった場合には、様々な角度から検討し、それが適切・適当であるかを判断します。適当でないとすれば当然お断りします。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "ワンヘルス課の講師謝金の金額水準への忖度の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "ワンヘルス課で不適切経理があった42件のうち約7割は5万円以上の謝礼金が払われていました。全体では5万円超は1割にも満たず、かなり高額な部類です。取材では大学の准教授に教授の単価を適用していたケースもありました。価格面でも、ワンヘルスを提唱する藏内勇夫県議側への忖度がなかったのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "講師にお呼びした何十人かの方は、藏内氏や県議会議員でもなければ藏内氏と関係のある方でもないと思います。事業の内容等を見て担当課が判断したのでしょうから、そこに忖度は考えづらいところがあります。ただ、他と比べて水準がそもそも高いのではないかという点については、事業を組み立てるときにどのような方が講師として必要かを議論すべきであり、厳しく見ていきたいと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "ワンヘルスを提唱しているのが藏内氏なので、ワンヘルス事業全体に対する忖度があるのではないかという声が実際にあり、そこをお伺いしたかったのですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "おっしゃるように、そういうことがあってはなりません。「ワンヘルスになると予算がつく」と喧伝されるようなことはあってはならないし、そう見られること自体、政策を推進している我々としても反省しなければいけません。今後はワンヘルスといえど同じ事業ですから、他との公平性・水準をしっかり見て横並びで判断することが重要です。ワンヘルスだから云々ということはないし、意識の中にもないし、あってはならないし、今後一切そういうことはありません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "宿泊した部屋のグレードについての認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "これまで知事として高額な部屋に泊まって、それが高額だと感じられたことはあるでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "前提として、私からどのホテルのどの部屋と指定することはまずありません。実際に泊まってみて、その部屋がいくらであったかも正直言って知りませんでした。しかし広さなどを見れば立派な部屋だなということは分かりますから、金額は分からないにしても高いだろうなということは当然分かる、私もそう思います。ただ、それを改めて問わなかったことについては反省しなければいけないと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "海外活動に関する第三者委員会の設置",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "海外活動に関する第三者委員会の設置について、知事は県の監査委員による監査などを理由に後ろ向きな考えを示されていますが、改めて設置が必要ないと考える理由をお伺いできますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "第三者委員会といいますか、第三者の評価は、今、有識者を選定しているところです。監査で見ていただいたものもありましたが、よく確認すると執行部の23件については監査が入っておらず、議会のほうに2件ほど入っている状況です。第三者の目で経費の支出が適正だったかを評価していただく必要があると考え、会計処理の問題ですので公認会計士、法律的な観点から見ていただく弁護士、県民目線で評価していただける方を考えており、今月中にはお願いしたい。評価結果は9月には公表させていただきます。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "評価ではなく、調査自体に第三者を入れて徹底的に調べることが必要ではないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "海外活動の経費については全て会計処理の証拠書類が残っており、要するに会計処理の問題です。改めて事実関係を調査しなければいけないという問題ではなく、既に情報公開の対象で全て明らかになっていますから、証拠書類を1件ずつ見ていただき、評価していただくことが重要だと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "副議長の音声データと議長・副議長ポストを巡る金銭授受疑惑",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "中尾副議長の音声データについて、本人の声とほぼ間違いないとの結果が出ています。こうした金銭のやり取りが県議会の中で行われてきたことについて、知事の所見をお願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "金銭の授受が行われてきたかどうか、結論を言うのはまだ時期尚早ですが、極めて由々しき問題です。県民の皆様から疑念を持たれ、県議会の品位が傷つき、福岡県の名誉も損なわれる事態になっており、全国にも報道されています。一刻も早く事の真偽を明らかにしていただきたい。声紋鑑定で音声データが副議長本人の声と極めて高い精度で一致するとの報道も読みました。これまでの副議長の説明との整合性を含め、県民の皆様、私も含めて抱く疑念は一層深まったと言わざるを得ません。県議会議員は県民の一票による負託を受け、県民の代表として高い倫理性と説明責任が求められます。その信頼が大きく揺らいでいる現状を極めて深刻に受け止め、憂慮しています。地方自治法上、知事に県議会を指導する権限はなく、議会の自浄能力に期待するほかありません。しかし事実関係を曖昧なままにせず、水かけ論を繰り返さず、第三者を入れた徹底的な調査の結果を速やかに県民の前に明らかにしていただきたい。一人一人の議員が誠実に説明責任を果たすべきです。県民の信頼回復に向けて覚悟を持って行動されることを強く求めます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "県民からの苦情への受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "県にもかなり県民からの苦情の電話やメールが届いていると聞いていますが、どのように認識されていますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "広報課",
            content:
              "今、集計をしておりますので、後ほど広報課から御連絡いたします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "3月ぐらいからいろいろな問題がありましたから、そういうものの累計もあります。今回の金銭授受についてどうかは、きちんと整理してから御報告します。県民の皆様から、私も含めて疑念が一層深まるような事態になってしまっている。だから水かけ論ではなく、早く第三者による調査によって真実を明らかにしていただきたいということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "知事と藏内議長・自民党県議団との忖度、FOFへの支援",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "この背景に、知事と藏内議長ないし自民党県議団との間の忖度が関係していたのではないかと思ってしまうのですが。忖度してワンヘルス事業をやってきたわけではないのですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全くございません。ワンヘルスの話と金銭授受の話は全く関係ありません。議長・副議長ポストを巡る金銭授受の問題について、私は全く関与しておりませんし、このことについて藏内氏と話をすることもありません。ワンヘルスは子供たちの命を守り、そのために地球環境を守るという重要な取組であり、感染症対策やCO2、マイクロプラスチック等の環境保全の取組を地道に進めていきたい。これは藏内氏が云々ということとは全く関係ありません。ワンヘルスも彼が提唱したわけではなく既に世界で進められている話で、それを日本に伝えておられたのが藏内氏であり当時の横倉日本医師会会長であるということで、それはそれで御功績だと思いますが、だからといって彼のために、彼の利益になるためにワンヘルスを進めることは全くあり得ない話です。",
          },
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "アクロス福岡の中にFOFのオフィスを構えるのを県が費用負担したり、県職員を派遣したりして、この3年ほどで2億円ほど使われていると思いますが、そのことはどう説明されますか。今後も支援を続けるお考えに変わりはないですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "例えば県で国連ハビタットを誘致し財政的な支援を行っていますが、同様にFOFについても県や地元経済界の皆様とともに招致・誘致してきた経緯があります。財政的基盤が弱いこともあり、政策目的に照らして必要な支援を行っています。職員については実務研修という位置づけではなかったかと思いますが、正確には改めてお答えします。FOFはここを拠点にアジア等の感染症関係のデータの集積・分析を行い、ワンヘルスに関連する事業を展開するものですので、妥当な政策については支援してまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "金銭授受疑惑を知事は事前に知っていたか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "知事は報道が出た際に「我が目と耳を疑った」と発言されていましたが、県職員の方々には報道前から大体いくら払われているという話を御存じの方も結構いらっしゃいました。知事は本当に知らなかったんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "噂話的なものは随分以前に聞いたことはありますが、具体的なことは一切知りませんし、また知りたくもありませんし、一切存じ上げませんでした。ですから金額も含め、報道が出たことについて非常に驚いた。これは正直な感想です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "知事選に際して県議から金銭を求められたことはあるか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "時事通信社",
            content:
              "2021年と2025年の2回の知事選に際して、県議会議員の誰かから金銭の提供を求められたことはなかったということでよろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全くございません。2021年に最初にこの場所で出馬表明をさせていただきましたが、その背景は、10年お仕えしてきた小川知事が病に倒れられ、それがコロナの最盛期という厳しい時期で、まさに福岡県が緊急事態という状況に陥ったことです。正直、知事選に出ようなどと思っていませんでしたが、当時県議会の全ての会派の議員の皆様の連名で要請状を突然突きつけられました。それをどう受け止め、かつ緊急事態の中で逃げるわけにはいかないと自ら思って出馬を決めました。そういう経緯がありますので、私からお金をお渡しして知事の座をということはあり得ない話です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "「先生」の呼称や起立・お辞儀の慣例をやめる指示の経緯",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content:
              "先生と呼ぶのをやめる、お辞儀をやめるというのは、いつ、どなたを対象に話されたのですか。またそうした慣例はいつ頃からのものですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "7月9日です。会議室に各部長、教育長、県警本部、それから人事委員会や監査委員会など他の行政委員会の事務局長にも来ていただきました。私の命令系統を外れるところもありますが、こういう考えだと知っておいていただくことが必要だと思いました。慣例がいつ頃からかは分かりません。正直言って私も先生と呼んでいました。1つの慣例というか癖のようになっているのです。委員会でお辞儀をするというのは、少なくとも私が属したことのある委員会ではなかったと記憶しています。委員会によって雰囲気や慣習が違い、執行部の対応の仕方が異なっている。これはこの際、全てやらないよう指示しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "副首都法案への受け止めと政令市との新連絡会議",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "国会で議論が大詰めになっている副首都法案への受け止めと、課題点や懸念があれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今日の報道ではデジタル技術の活用も盛り込もうということも聞いています。これから法案ができ、基本計画が示されてくると思いますから、それを具体的に捉えていきたい。一番きちっと進めなければいけないのは政令市との協定・協約です。これまでも担当部署間で情報共有を行ってきましたが、法案成立後の具体的な検討を円滑に進めるには同じ座敷をつくる必要があると思い、両市と新たな連絡会議を立ち上げたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "政令市との連携以外に、副首都に向けて進めていることはありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "県として手を挙げるわけですから、県は福岡市と北九州市だけではありません。久留米も飯塚もあり、市町村があります。市長会・町村会の皆様とも既に協議を始めています。副首都の機能を維持し企業が集積してくるとなれば、福岡市内・北九州市内だけではないでしょうし、その機能を維持するにはエネルギーも水も食料も、もちろん人材も要る。こういったことをしっかり支えてもらうのが県内市町村の皆様にお願いしなければいけないところで、これも含めて今、協議を始めています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "県政をめぐる様々な課題や疑念の報道は、福岡が副首都を目指すに当たって影響する可能性はないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "高島市長も会見でおっしゃっていましたが、副首都を目指すことは非常に重要な岐路に差しかかっています。ここで県政の信頼が揺らぐ事態に陥っていることは極めて憂慮すべきで、副首都を目指す上でこの問題が支障とならないよう、早期に様々なことを解決していきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 23,
        title: "副首都に向けた新連絡会議と現行体制との違い",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content:
              "新たな連絡会議は、現状の両市との連絡網とどう違い、どういった部分を検討することを想定されていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今まで我々もプロジェクトチームをつくっていましたが、これはどちらかというと行政機能のバックアップで、防災などが中心でした。しかし副首都を取っていくもう一つの大きなものは、多極分散型の経済圏をつくることです。これをがっちり取ることで税制・財政、法規制の優遇措置が受けられ、東京からの本社機能の移転や製造装置の移転につながっていくと思います。そう考えると産業、物流、交通といった基盤整備の問題も出てきますので、防災はもちろん交通・産業・物流・都市基盤まで幅広い政策課題を全庁横断的に推進する体制へと、プロジェクトチームの組成を変えようとしています。政令市との連絡も行政機能のバックアップの話が多かったので、産業・経済の分野まで広げた3者の連絡会議をつくっていかなければいけないというところです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 24,
        title: "委員会前の挨拶回りの実態",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "FBS",
            content:
              "委員会の挨拶回りについて、これまでは全ての委員のところに回っていたのでしょうか。また本会議のときの対応は変わるのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全部を私も分かるわけではありませんが、聞くところによるとほとんどの委員のところを回っていたということです。本会議については、その都度挨拶するようなことはしていません。今回の見直しは委員会のときの話です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 25,
        title: "県政の前向きな取組が取り上げられない現状への認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "今、福岡県全体に悪いイメージが持たれ、県職員が一生懸命考えた施策や明るい話題が取り上げられない状況にもなっていると思いますが、知事の認識はいかがでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "よくぞ聞いてくれました。まさにおっしゃるとおりで、非常にスキャンダラスな話題が多く取り上げられる。これは報道の皆様の責任において注目すべき点を取り上げているのですから、それをどうこうは言いません。ただ、県政はそればっかりではない。福祉医療、産業経済、教育、文化、スポーツなど、いろいろな取組をやっています。こういった前向きの事業・取組もぜひ取り上げていただきたい。そのことに対して今いろんな問題が支障になっているのであれば極めて残念であり、これをなくすためにも一刻も早く改めるべきは改め、事の真偽を明らかにすべきはする。これを私たちも県議会においてもやっていかなければならないと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 26,
        title: "一連の問題のつながりと第三者委員会設置の必要性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "告発をしている吉松源昭県議は、大金を要求されたことを「カツアゲ」と表現し、部課長会のパーティー券購入は県職員へのカツアゲ、高額と指摘される海外視察は県民からのカツアゲだとして、一連の問題がつながっていると主張しています。この指摘への受け止めと、金銭授受も含む一連の問題についての第三者委員会設置の必要性について、どうお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "金銭授受の問題は、まずその事実であるかどうかも分かりませんし、もしも事実であったとして、そのお金が個人のお金なのか政治資金なのかという仕切りもあり、どう動いているかも分かりません。ただ、吉松さんがおっしゃるように、渡した金の穴埋めを政治資金パーティーで得た資金でしていたということであるとするならば、県職員に限らず、議長就任をお祝いしよう、応援しようという思いで参加された皆様の参加料がそういうことに使われていたわけで、極めて残念なことだと思います。様々なことがつながっている具体的な事柄としてこうということはあまりないと思いますが、何にせよ全てのことがいろいろな意識の中でつながっている、原因になっているところはあるように思います。それが様々な忖度を生んだり、疑われるような事象となって出てきたりしている。そういうことを小さなことから一つずつ見直し、改めていく。一歩一歩です。一口にふわっと言っても、これは直らないと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "県が県議会も一括して第三者委員会を設置し一連の問題を調べさせることも、二元代表制といっても原理的には可能なようですが、現時点では時期尚早というお考えですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "基本的に、私も県民の皆さんから直接選ばれ、議員さんたちもそれぞれ直接選ばれている。県政の両輪です。やはり県議会たるもの、しっかりとした自浄作用を自ら果たすべきであると思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "議会は第三者に依頼した聞き取り調査を行う方針ですが、日弁連のガイドラインに基づいた第三者委員会の設置にはなっておらず、誰が聞き取るかによって実効性が問われます。現時点での議会の対応について、知事の評価をお願いできますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "スピード感を持って調査を進める姿勢は必要だと思います。ただ、我々も同じですが、第三者にお願いするときは、極力、県といろいろなしがらみのない方であるべきです。県議会とかねてから関係のあった方になると、信頼性において首をかしげる方も出てくるのではないかと思いますから、一定のきちんとした距離感のある方を選ぶべきだと私は思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 27,
        title: "ワンヘルス課に偏った理由、虚偽記載の認識と処分の検討",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "89件のうちワンヘルスが42件と偏っている理由について、どのようにお考えですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "講演会やフォーラムの回数が多かったこともあるかと思います。同じ所属で事務処理をしていますから、そのときの基準の捉え方が同じような考え方であったので、そういう件数になっているということです。今後は今日示した財政課の新たな基準に照らして、同様の事業をするにあたっても見直した上で行うと思っております。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "不適切な内容については、実態と異なるという意味で虚偽の記載をしたという認識でよろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "時間数とか、結果的には虚偽だということになります。勝手に推測して時間を積み上げて、支払われた金額自体は別の考え方で当該講師と協議して決められていたのに、それを明記せずに単純な「何千円×何時間」を根拠にしていた。この根拠は全く空虚であり、虚偽と言えば虚偽になってしまう。非常に問題があると思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "虚偽記載をした職員に対して処分を検討する予定はあるのか、また講師の皆様に返済を求めるお考えはあるのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "極端に過大な金額であるということにはなっておりません。ただ、事務処理において決裁が行われるわけで、そういう記載をそのまま認めて見過ごしていたことになります。これについては厳重に指導しなければいけない。処分については、今後、内部統制室においても検討する考えです。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-07-29",
    title: "令和8年7月 知事定例記者会見（7月29日）",
    held_at: "2026-07-29",
    youtube_url: "https://www.youtube.com/watch?v=2qg4bmmE8Y8",
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "令和8年熊本地震への支援",
        summary:
          "昨日（7月28日）、熊本県で最大震度7の令和8年熊本地震が発生し、大規模な災害となった。犠牲者への哀悼と被災者へのお見舞いを述べ、県として昨日直ちに災害支援本部を立ち上げ、プッシュ型でリエゾン3名を熊本県へ派遣（現在宇土市で活動中）。DMAT・DPAT（心のケア）も昨日入り本日から活動開始し、DHEAT・保健師チーム・応急危険度判定士も要請があり次第派遣できる体制を整えた。県所有のトイレカーを宇土市へ出動させることで調整がつき、物資搬送もトラック協会等と協議中。県庁と県内13カ所の保健福祉（環境）事務所に義援金箱を設置し、専用口座も準備でき次第開設する。県内で現段階で大きな被害は確認されていないが、余震に注意するよう呼びかけた。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "県営筑豊緑地「野球場・庭球場・球技場」の愛称決定",
        summary:
          "県営筑豊緑地の野球場・庭球場・球技場の愛称を「hyouboみらいパーク筑豊」に決定した。「みらい」にはスポーツを通じて夢や目標に挑戦する子ども・若者への願いと、この球場から未来のスターが生まれてほしいという思いを込めた。優先交渉権者は株式会社票簿会計センター、ネーミングライツ料は年301万円、契約期間は令和8年9月1日〜令和11年3月31日。9月1日以降は大会・報道でこの愛称の使用を依頼し、看板表示は10月以降を予定。ネーミングライツ収入は、野球場のホームベース・各塁のベース、テニスコートのポールやネット、球技場のサッカーゴールネットの更新に活用する。同3施設は国際車いすテニス大会や高校野球、サッカーのインターハイ予選、ラグビー社会人リーグなども開催される筑豊地域のスポーツ振興の中核施設。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/294364.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "「令和8年福岡県地域限定保育士試験」の実施結果について",
        summary:
          "今年度初めて実施した地域限定保育士試験で48名が合格した。保育人材の確保は喫緊の課題で、定員があっても保育士を確保できず子どもを受け入れられない保育園もあることを踏まえ、今年度から同制度をスタートさせた。4月に筆記試験、6〜7月に平日・土日など複数コースで各5日間の実技講習会（音楽・工作・絵本の読み聞かせの演習や保育現場実習を含む計27時間）を実施。地域限定と通常を合わせた受験申請者数は4年ぶりに増加し、地域限定には365名が申請、筆記通過者のうち辞退1名を除く48名が講習会を受講し全員合格した。合格者アンケートでは、通常の保育士試験を受験する予定はなかったが本試験を知って受験を決意した人が8名（合格者の2割）おり、制度実施の成果と捉えている。合格者は県への登録申請後、早ければ10月から勤務し、保育士・保育所支援センターがマッチング等で就職を支援する。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/294365.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 3,
        title:
          "職員による議会質問情報の提供（横流し）・質問作成に関する調査結果、対応方針について",
        summary:
          "県職員による議会質問情報の他会派への提供（横流し）や議会質問作成への関与が報道されたことを受け、知事部局を対象に調査を実施した。【横流し】令和7年度に本庁の課長・室長以上だった現役職員136名に匿名調査（130名回答）を行い、質問情報を他会派に提供したことがあるとの回答が28名。当時の知事部局10部すべてで提供の事実が確認され、提供先は自民党県議団。契機は「前任者の引き継ぎ」「円滑な議会運営のため自発的に」「上司からの指示」「会派からの要求」など、意図は多数会派に配慮した議会運営の円滑化。顧問弁護士は「法に抵触する行為はなかったが、外形的に特定会派に利するように見え、全体の奉仕者として望ましくない」との意見。今後は執行部職員が会派・議員から提供された質問情報を他会派・議員に提供することを禁止する。【質問作成】令和5年度以降に本庁の課長・室長以上だった現役職員186名に匿名調査（全員回答）を行い、代表質問・一般質問や委員会質問の作成に関与したことがあるとの回答が約半数の96名。作成先は自民党県議団95名、民主県政県議団35名、公明党13名、新政会24名、少数会派5名。経緯は議員・会派からの依頼・要求や上司の指示で、自ら作成・部下へ指示した例も確認。顧問弁護士は地方公務員法に抵触しないとしたが、執行部が質問の骨子・原稿を作成することで議会の監視機能が形骸化する恐れがあったとし、幹部職員が議会質問の原稿作成を行うことを禁止する。本日、全所属に議会質問の取り扱いに関する通知を発出した。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/294366.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 4,
        title: "ワンヘルス施策に関する行政改革審議会への諮問について",
        summary:
          "県が推進するワンヘルス施策について、行政改革審議会に諮問することを決定した。ワンヘルスは人と動物の健康、環境の健全性を一体的にとらえる理念で、新型コロナのパンデミックを契機に重要性が再認識され、WHOやG7でも推進が共有され、国も厚生労働省にワンヘルス対策推進室を設置している。福岡県は議員提案条例の制定を契機に全国に先駆けて取り組み、県内60市町村すべてがワンヘルス推進宣言を行っている。一方で、これまでの施策事業をワンヘルスの理念のもとでどう位置づけて進めてきたのか県民に十分説明できておらず、様々な疑念や指摘を招いたことを重く受け止め反省している。このため行政改革審議会で専門的・客観的に、ワンヘルス施策事業の必要性・妥当性の検証と評価、施策の体系化・整理、今後のあるべき姿についての提言を求める。開催時期やスケジュールは決まり次第知らせる。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/294367.pdf",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "横流し・質問作成の問題認識と知事自身の職員時代の関与",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "横流しと質問作成がそれぞれなぜ起きていたとお考えか、知事御自身として何が問題だったとお考えかをお聞かせください。また、知事は財政課長など要職を歴任されていますが、御自身が横流しや質問作成に関与されたり、直接の関与はなくてもそうしたことを職員時代に見聞きされたことはありましたか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "こうした行為は議会制民主主義の根幹を揺るがす問題であり、執行部として深く反省しなければなりません。職員には議会運営の円滑化という意図があったのかもしれませんが、あってはならないことです。なぜ行われていたかというと、議員の政治資金パーティー券の組織的購入問題にも表れているように、40年来の長い時間の中で形成されてきた議員と職員の間の上下関係、意識の中の上下関係が大きく作用しており、議員から頼まれたことに従わざるを得ないと思ってしまっていた。質問の横流しや作成は禁止し、委員会での過度な挨拶や議員を「先生」と呼ぶことをやめるなど、私も含め職員の意識に根づいているものを徹底的に変えていきます。私自身は財政課の経験が長く、係長や課長補佐は議会のフロントとして質問・答弁のやり取りをする場が多いですが、質問をつくってくれと言われた記憶はなく、データや制度・法令の正確性を説明することはあっても質問そのものをつくったことはなかったと思います。他会派の質問を全部持ってこいと言われた記憶もありません。ただ、自民党県議団から「こういう課題を質問したいが、よその会派がこのテーマを取り上げることはあるか」と聞かれた記憶はあり、私が情報を持っていれば「どの会派が問題意識を持ち質問しそうか」をお伝えした記憶があります。これは反省しなければなりません。最大会派としての優先順位づけの中で、他会派が同じ課題を聞くなら自分たちが先にという意識が働いたのだと思います。結果として議会の監視機能を形骸化させ、他会派の議員が一生懸命つくった質問が二番煎じになり健全な議会討論に影響を与えていたということで、反省しなければなりません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "ワンヘルス諮問のタイミングと県議会問題との関連",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "ワンヘルス施策の行政改革審議会への諮問は、今の県議会の一連の問題とも関連して、ネット上を含めワンヘルス自体への疑問や批判が上がっていることを意識して、このタイミングにしたのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "もちろんです。批判や疑念、誤解もありますが、その誤解を生んだのは、我々の県民への説明が不十分で、ワンヘルス施策をどう位置づけて進めるかの体系的な整理ができないままだったからです。ワンヘルスは日本でも福岡県でもなかなか知られておらず、知ってもらいたいという思いから様々な事業にワンヘルスの冠をつけたりしていた。その結果「ワンヘルスといえば何でも予算がつく」という誤った認識が生まれ、職員もそう受け止めてしまっていたかもしれない。大いに反省すべきで、改めて行政改革審議会で第三者の目で検証・提言をいただきたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "質問作成の規模の大きさへの受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "質問作成では幹部の半数が関与し、その多くが原稿を全て書いていたという回答でした。かなりの規模ですが、知事はどう受け止めましたか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "件数は非常に多いと思います。横流しは令和7年度、作成は令和5〜8年度を調査しており、現段階でこれだけ常態化しているということです。この常態化に驚きましたし、本当に反省しなければいけないことだと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "議会質疑が「茶番」と見られることへの認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "執行部が議員の質問を書いているのは県民から見ればかなり驚きで、議会でのやり取りが茶番・プロレスではないかと見られる方も多いと思いますが、その点はどうでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そのような批判は当然あると思います。質問からつくるとなると、我々が議会質問をコントロールし、執行部に対する議会の監視機能を弱め阻害しているのではないかという疑念を持たれます。そういう疑念を持たれる状態になっていたことを反省し、もっと早く改めるべきだったと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "答弁の骨子返しの必要性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "議会質問のやり取りでは答弁の骨子返しもされていると思いますが、骨子返しは必要なのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "代表質問など本会議場では質問時間が限られる中で、こちらもポイントを押さえた答弁とし、相手の課題意識と我々がずれていては議論になりません。かみ合う議論をしていく上で効果・効用はあると思います。ただ、骨子返しが根回しになってはいけないと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "執行部側にもメリットがあったのではという指摘",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "取材では、各部署が進めたい政策について議員に質問させ知事答弁を引き出せば予算がつく、自分で質問案をつくることで踏み込んだ質問をさせないなど、執行部側もメリットを感じてやっていたという話も聞きます。その点はどうお考えですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そういう動機を聞くと、先ほどは議会の監視機能のコントロールと申しましたが、知事に対してもコントロールしようとしていたのかと少々驚きます。議員や会派からの指摘・政策提案は尊重すべきで、我々は「検討します」と答える以上リップサービスではいけない。そうやってきたつもりですが、そのやり取り自体が歪んだ目的になっているなら、県民から見ても到底認められるものではないと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "地方公務員法・守秘義務違反の可能性と外部による検証",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "大学の識者に聞くと守秘義務違反や地方公務員法上の問題ではという指摘もあります。顧問弁護士の見解では法律違反はないとのことですが、本当に地方公務員法上の違反はないのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "特定の会派への利益供与を意図していたかというと、そうではないということです。守秘義務のところですかね。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "福岡県と福岡県議会は同じ地方公共団体ですので、同一の地方公共団体の中では漏えいに当たらないという見解を顧問弁護士からいただいております。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "あくまで顧問弁護士に確認したということだと思いますが、外部の人に見てもらったほうがよいのではと単純に思います。その点はどうお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "事実は既に職員から明らかになっていますので、その法令面での解釈の問題です。顧問弁護士だから内部ということはなく、弁護士は法律上の義務を負い責任ある回答をされますので、法令上の解釈は顧問弁護士にお願いしても問題はないと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "知事自身の職員時代の関与と当時の受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content:
              "知事御自身は質問をつくってくれと言われたことはなく関与はないとのことですが、御自身の関与は本当にないのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "作成のほうはですね。横流しのほうは、先ほど説明したように、横流しと言われても仕方のないようなことにはやはり関与していたということです。それはフロントで活動していた財政課の課長補佐や係長のころで、自民党の議員との接触・やり取りが多い立場です。今もそうでしょう。横流しは知事になる前のことです。同僚というより他の課においても、そういうことがあるのは聞いていました。当時それをどう思ったかというと、私も反省しなければいけないのですが、意識の中で、そうせざるを得ないものだと自分自身を納得させていたのが実態だと思います。今も行われていることは薄々感じていたのではという点については、そのとおりで、だからこそ現在の状況を正確に把握しなければ次の手は打てないと考え、昔話ではなく今どうなっているかを把握するために調査をやったということです。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "財政課の職員は、補佐や係長が直接質問の確認などに行くことが多くございます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "横流し・質問作成は何十年前から常態化していたのか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "何十年ぐらい前からこうしたことがあったという認識でしょうか。当時と比べて今のほうが多いという感覚か、同じ程度の件数だとお考えですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "いつからかは私もよく分かりませんが、私が係長の頃というと相当前で、20年とは言わず、どうかすると24、5年前ぐらいです。その頃から今申し上げたようなことがありましたから、かなり以前からあったということです。当時と今を正確に比べることはできませんが、特に質問を作成する件数は非常に多く、以前より相当多くなってきているのではないかと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "職員時代の横流しの程度と罪悪感・契機",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content:
              "知事が職員時代に横流しをされた際、他会派の具体的な質問内容までお伝えするものなのか、趣旨程度なのか、どのレベルまでお伝えしていたのでしょうか。当時、あまりよくない行為だという認識はありましたか。前任者からの引き継ぎや上司からの指示はあったのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "他会派の質問全文をお渡しした記憶はありません。ただ、同種の質問について、どういう角度・趣旨でどういうことを求めているのかを会派が知りたいということに対し、知っている限りをお話ししたということです。罪悪感はもちろんありましたが、そうせざるを得ないという意識の下で自分を納得させて対応していたのが実態です。上司からの指示というより、全体として議会運営を円滑化しなければという思いの下でやったのが実態で、相手は自民党です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "調査対象を課長以上に限った範囲の妥当性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content:
              "知事の係長・課長補佐時代の話を踏まえると、今回のアンケート対象が課長以上というのは、もう少し対象範囲が広くてもよかったのではないですか。対象は令和7年度にされたということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "財政課はある意味特殊で議会のフロントとして動きますが、今は各部がしっかり議会とやり取りしており、各部の課長等が分かっていると思いますので、そういう形で調査をしました。とにかく今どうなっているかを把握しなければいけないということで、令和7年度を対象としています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "横流しと質問作成で調査対象年度が異なる理由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content:
              "横流しと質問作成で対象年度が違うのは、何か理由があるのでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "横流しは、その事実の有無や前任からの引き継ぎなど慣行として行ったことを把握したいと思い、昨年度1年間を対象としました。作成は、質問が当たる・当たらないといったことで作成自体に至らない場合もあり、もう少し広範囲にすべきと考え、現在の県議会の改選後である令和5年度以降を対象としています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "熊本地震での福岡県関連の被災者情報",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content:
              "地震の件で、熊本で被災された方に福岡県関連の方がいらっしゃるといった情報は入っていますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "防災危機管理局",
            content: "今のところ、そういう情報は来ていません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "質問作成の件数が増えた背景",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "質問をつくる件数が以前より多くなっていると感じる背景として、何か思い当たることはありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "科学的にではなく主観でのお答えですが、我々の頃は他会派の質問の趣旨や目的を聞かれる程度で、質問自体はそれぞれの会派でつくられていたと思っています。そもそも質問からつくることが以前はそんなに多かったとは思えないので、増えていると感じるということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "他自治体もやっているという意識の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "福岡県がやっているならほかの自治体でもあるのではと思います。ほかの自治体もやっているからという意識で続けていた感覚はあるのでしょうか。今回のアンケートに他県がやっていたからという回答はありましたか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "少なくとも私はありません。よその自治体がどうこうという意識はなかったし、職員もよそがやっているからうちもやっていいという理由でやってきたことはないと思います。アンケートにもそういう回答はありません。あるのは議会・議員に対する上下関係のような意識で、言われたら仕方ないという思いです。関わった職員も正しいこととは思っていなかったが、せざるを得ないと感じていた。私もかつて同じでした。だからこそ議会と執行部の関係を対等な関係に立て直し、職員の意識を払拭していく。あしき慣例・慣習を改め、決別し、意識と行動を変えていく。通知や禁止を出しただけで改まらない可能性もあり、匍匐前進的に粘り強くやってまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "具体的な自民党議員名は判明したか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "自民党の質問のやり取りは政審会長など責任者と行うケースが多いと想定されますが、具体的な議員名など詳細まで調査で明らかになったのでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "具体的な議員名は今回の調査では回答がありません。自民党の政審会の方という回答はありました。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "政策審議会（政審会）が質問をつくりますから、どうしても政審会のメンバーとのやり取りが求められると思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "議会の質問作成能力と議会側への申し入れ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "議会側からつくってくれという依頼があったなら議会側にも相当な責任があると思います。議会にそもそも質問作成能力があるのかについての認識と、議会側に何を求め、今後どういうアクションをするのかをお伺いします。執行部として議会PTなどで正式に申し入れるのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "議会に質問をつくる能力があるかというのは極めて失礼な話で、各議員は選挙区で県民の負託を受けた代表として県政全般に深い認識と問題意識を持って活動されています。質問されるのは当然のことで、その質問そのものを我々に委ねられるのは理解に苦しむところです。議会に対しては、今回の調査結果と全庁的な通知を出したこと、今後こうしたことには対応しないことをしっかりお伝えします。議会PTなどでの正式な申し入れの形式はまだ整理していませんが、議会にも正確に認識していただく必要があるので考えたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "無断で横流しされた他会派議員への思い",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content:
              "他会派の議員も1票の負託を受け多様な言論を守るために議員になっている中で、自分たちが何十時間もかけてつくった質問を無断で自民党会派に横流しされたことに強い憤りを感じています。他会派の議員に思うことはありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "研究・調査をして質問を組み立て質問しようと思っていたものが阻害された、そういう経験のある議員もいらっしゃると思います。大変申し訳ないことだと思っています。そういうことが起こらないよう、これからはしっかり禁止し、議員の質問権を守っていくことにつなげてまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 23,
        title: "無断横流しか、二番煎じの調査の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "今回の調査では28人全てについて無断で横流ししたという結果でしょうか。事前でも事後でも他会派にお断りをしていないという調査だったのでしょうか。また、結果的に二番煎じになったのがどのくらいあったかの調査はされないのでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "無断か、事後で報告したかといった調査報告はありませんでしたので分かりませんが、無断でやったのかなと思っています。二番煎じの件数については今回調査をしていないので分かりかねます。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "私も、事前であれ事後であれ、当該他会派の議員に「こうしました」とは恐らく言っていないと思います。二番煎じについては、年4回の議会で知事答弁だけでも1回200件近くあり、それを検証するのは非常に時間がかかる。まずは職員（人）に着目して、やったことがあるかどうかを調査したということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 24,
        title: "知事就任後に自ら是正しなかった理由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "罪悪感はもちろんあったとのことですが、であれば知事就任後にリーダーシップを取って自ら変える判断もあったと思います。今回の報道に至るまで対応しなかった理由は何でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "私自身も含めて意識を改めなければいけないと思っていました。もっと早く踏み込んで変えていくべきでしたが、自分自身も長年定着した意識の中で、言えば仕方のないことと思ってしまっていたのかもしれません。個別のこのことというより、全般的な議会・議員との間の意識について反省しなければいけないと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 25,
        title: "ワンヘルス全施策の検証と不適切と判断された場合の対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "これまで実施してきたワンヘルス施策の全てについて検証・評価を受けるという理解でよいでしょうか。その結果、不適切と判断された場合に講じる対応策はありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全てについて検証・評価をお願いしたいと思っています。不適切と判断された場合の対応は、調査・評価の結果を見てからでないと、今、予断を持ってお答えするのは難しいです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 26,
        title: "少数会派への質問作成は忖度だけで説明できるのか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "質問作成は自民党だけでなく新政会や公明党、少数会派も対象に入っています。数の少ない会派への作成は、忖度だけでは説明できないのではと思いますが、どう認識されていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "議会・議員に対する忖度が、自民党だけでなく議会全体に対して、うまくやらないと議会審議が滞る、議案が通らないといった不安・懸念からくるものだと思います。もちろん自民党は単独過半数の最大会派なので件数が一番多いですが、同じような意識で議員と接してきてこうなっているのだと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 27,
        title: "全体の奉仕者としての適否と法的問題",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content:
              "他会派の議員も選挙で選ばれ民意を負託された存在ですが、そこへ自民党に質問が横流しされる行為に関わる者は、全体の奉仕者としてふさわしい行為をしていると知事は思いますか。望ましくないと思う一方、法的には問題ないという理解でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全体の奉仕者として望ましくないと顧問弁護士も意見しており、私も全くそう思います。地方公務員法上の問題はないと、今、法的な整理をしていますが、公務員としてのあるべき態度としては問題があると思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 28,
        title: "ワンヘルス諮問と議会・執行部関係のゆがみ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content:
              "ワンヘルス施策を行政改革審議会に諮問するのも議会と執行部の関係の中で進むべき施策の一つだと思いますが、理解を得られていないとして諮問することになっています。少しゆがんだ関係がこういう結果につながっていると知事は思いますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "パーティー券の問題なども含め、今、県民から疑念を持たれている事態になっており、そういうことが影響していることもあり得ると思います。県民のための政策・県政を進めているのに疑念を生じさせているとすれば、ここで一度立ち止まり、第三者に見ていただいて、あるべき政策の進め方・事業のやり方に立て直すことが必要です。特にワンヘルスについて指摘をいただいているので、その方向を取り、行革審にお願いしようと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 29,
        title: "議長・副議長ポストを巡る金銭授受疑惑への議会の対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "議長・副議長ポストを巡る金銭授受疑惑について、その後も証言が相次ぎ、中尾副議長が議員辞職しました。注目度が増す中、問題の受け止めと、今後の調査のあり方も含め議会としてどう取り組むべきか、改めてお願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "結論から申し上げると、今回の議長・副議長ポストを巡る金銭授受疑惑については、県議会自らが日弁連のガイドラインに基づいた第三者委員会を設置し、その調査・認定・評価を受けることが望ましいと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 30,
        title: "ワンヘルス事業で不当な税金支出はなかったか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "ネット上では特定の議員の影響力が強く、県政がゆがめられて税金が不必要に使われたのではという疑念が出ています。これは誤解であって、ワンヘルス推進に当たり不適切な事例や税金が不当に使われた事例は一切なかったという認識でよいでしょうか。無駄な支出はなかったが第三者に見てほしいということか、あったかどうかも含めて見てほしいということか、どちらでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "議員提案条例の制定以降、県として推進してきましたが、その理念のもとでどう位置づけたのか、どのような事業が必要かについて県民に理解いただく説明が不十分でした。その結果、多くの批判・疑念をいただいています。ワンヘルスの施策は様々な分野にまたがり、それぞれの目的で実施していますが、それが無駄だったのか、過大だったのかも含めて、今回、行革審で客観的に検証・評価いただき、体系化と今後のあり方の提言をいただきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 31,
        title: "副首都整備法成立への意気込みと今後の県の動き",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content:
              "先日、副首都法が成立しました。改めて知事の意気込みと、今後の県の動きについてお聞かせください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "副首都整備法の成立は大変意味深いものと受け止めており、副首都の指定を実現する取組を新たな段階に進めます。副首都は首都中枢機能の代替と、多極分散型経済圏の中核づくりの2つの役割があり、経済面では我が国の成長を牽引します。福岡県が指定されれば雇用を呼び込み、九州全体の成長にもつながる。福岡県・福岡市・北九州市が3本の矢となって指定に向けた取組を加速します。まず庁内のプロジェクトチームを副知事をトップとする全庁横断的な体制に強化し、両市とは部長・局長級のハイレベルな連絡会議を設置したく、構成や運営を両市と調整中です。県内の市町村会・町村会や経済界とも協議し、オール福岡で取り組みます。副首都という国家的役割を担う上でも県政への信頼が土台で、海外活動経費や部課長会のパーティー券問題は7月24日に申し上げたとおり日弁連ガイドラインによる第三者委員会に委ね、県として全面的に協力し、結果を踏まえて厳正に対処し必要な改革を断行します。責任と覚悟を持って先頭に立ち、県政への信頼を取り戻してまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 32,
        title: "地震発生後に県議が政治資金パーティーを開いたこと",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "責任と覚悟を持ってという中、昨日、地震が発生した後にもかかわらず、県議会議員がホテルで午後6時から政治資金パーティーを開いていました。県議会議員の対応として正しくないのではと思いますが、知事はどう捉えますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "初めてお聞きするのでどうお答えすべきか迷いますが、議員がそれぞれの政治活動を展開されること自体は妨げられるものではないと思います。ただ、熊本への支援に加え、福岡県でも震度5弱の市が2つあり軽症者も1名いて、気象台は今後1週間の余震に注意すべしとしており、県も災害警戒本部を継続しています。こうしたことを十分踏まえ、県民の代表である県議会議員として適切な行動を取っていただくことが必要だと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 33,
        title: "副首都に向けた両市との連絡会議の設置時期",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content:
              "副首都に関連して、両市との連絡会議をいつ頃までに立ち上げたいのか、見通しがあれば教えてください。",
          },
          {
            speaker: "secretariat",
            speaker_name: "企画総務課",
            content:
              "ただいま協議をしているところです。県だけで決められるものではありませんので、両政令市とよく相談して、できるだけ早く連絡会議の設置を進めてまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 34,
        title: "これまでのワンヘルス施策は妥当だったのか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "位置づけが誤解を与える部分があったとのことですが、これまで行ってきたワンヘルス施策自体については妥当だったとお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "ワンヘルスの理念は多分野にまたがり、様々な事業に取り組みそれぞれ意義のある取組はやってきたと思います。ただ、事業内容が過大だったのではという批判もあり、事業そのものの必要性や妥当性を今回、行革審で検証してもらいたい。我々としては、議会に予算・議案の形でお諮りして進めてきたものですので、必要なものであったとは考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 35,
        title: "海外活動を1年間自粛する判断",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "海外活動を1年間自粛する方針を示されました。これまで必要な海外活動だと訴えてこられた中で、その判断に至った考えをお伺いします。今後、必要であれば進めていく考えもありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "海外活動経費は第三者委員会で検証していただくことにしており、その結果が出るまでは知事・副知事の海外活動について県民の納得・了解をいただけないと思います。第三者委員会のスケジュールを我々が指図するわけにはいかないので、当面1年間としました。ただ、我々執行部の海外活動は視察を排除しており、友好団体とのMOU締結、海外からの誘客プロモーション、県産農林水産物の販路拡大、エネルギー問題など各分野で現地活動をしてきました。八女茶の輸出額が増えるなど効果も出ており、必要性は感じています。しかし経費について疑念を持たれている今は、まずそれを払拭しなければ目的を言っても納得いただけないと考え、当面自粛するとしました。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 36,
        title: "ワンヘルス施策とすべきだったかの妥当性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "FBS",
            content:
              "施策自体の妥当性はあったとのことですが、その施策をワンヘルス施策とすべきだったかどうか。施策は必要でも、果たしてワンヘルス施策とすべきだったのか、その妥当性について現時点のお考えは。場合によってはワンヘルスとすべきではなかったものもあったということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "両面あると思います。ワンヘルスという言葉になじんでいただきたいという思いから、従来からの継続事業にワンヘルスの冠をつけてきたところもあります。例えばイノシシや鹿などから農作物を守る柵を作る事業は年間9億円ほどやってきましたが、動物と人間の関係だからとワンヘルスに分類していた。この事業をやめていいのかというと違う。ただ、それがワンヘルスの施策だという位置づけ・体系化をしないまま突き進んできたところがあり、反省しています。ワンヘルスはSDGsのように概念が非常に広く、名前をつけたことで「何でもワンヘルス」「ワンヘルスといえば何でも予算がつく」という誤解・疑念を生じさせた面があるので、徹底的に洗い直して研ぎ澄ませていかなければいけません。私が知事になったのは新型コロナ最盛期で、多くの方が亡くなり地域社会も大打撃を受けた中でした。感染症の6割は動物由来で、起きてから慌ててワクチンや薬をと言っては手遅れ、人が死んでからでは駄目だという思いでワンヘルスに取り組んできました。研ぎ澄ませば核は感染症対策になってくるのかとも思いますが、私が結論を言うべきではなく、行革審で議論いただきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 37,
        title: "ワンヘルス検証の実施スケジュール",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "NHK",
            content:
              "ワンヘルスの検証について、いつ始めていつ頃までにというスケジュール感はありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "行革審には受けていただく話にはなっていますが、このテーマですので現在の委員だけでなく専門家を入れる必要もあり、その人選も進めなければいけません。もう少し時間をいただければスケジュール感をお示しできると思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 38,
        title: "守秘義務違反の指摘と情報が外部でないという解釈",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "識者からは横流しが地方公務員法上の守秘義務違反に当たるのではという指摘もあります。パー券問題のときは法抵触のおそれがあると指摘される可能性に触れていましたが、今回は抵触しないと明言されています。その違いはどう考えればよいでしょうか。県議会は外部ではないということですね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "県という組織は、二元代表制ではありますが、監視・審議・議事機関である県議会と我々執行部で構成されており、この中での情報のやり取りは公務員の守秘義務違反には当たらないという解釈をしています。県議会は外部ではない、という整理です。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-08-07",
    title: "令和8年8月 知事定例記者会見",
    held_at: "2026-08-07",
    youtube_url: null,
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "企業見本市「福岡ジョブ・コレクション」を初開催します",
        summary: "女性が活躍する県内企業50社を集めた企業見本市「福岡ジョブ・コレクション」を開催します。福岡会場は9月5日、北九州会場は10月4日。大学・短大・専門学校の女子学生が対象で、県内企業で働く女性社員や人事担当者と直接意見交換できます。20代の若い女性が東京圏などへ転出する傾向がある中、県内でのキャリア形成も選択肢に入れてもらうのが狙いです。",
        material_url: "https://www.pref.fukuoka.lg.jp/uploaded/attachment/295082.pdf",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "生理痛疑似体験セミナー（前期分）を開催します",
        summary: "生理に伴う不調は仕事にも影響しますが、県の生理休暇の取得率は令和7年度で1.1%（100人に1人）と低く、「上司が男性で言い出しにくい」などの声があります。そこで県は、生理痛を疑似体験できるセミナーを開催します。中小企業の経営者・人事労務担当者が対象で、座学や先進企業の事例紹介に加え、専用機器で生理痛を体験し、グループワークで働きやすい職場づくりを考えます。前期は9月8日〜17日（申込8月末まで・無料）。生理休暇の取得は当然の権利という理解を広げ、誰もが働きやすい環境づくりにつなげる狙いです。",
        material_url: "https://www.pref.fukuoka.lg.jp/uploaded/attachment/295083.pdf",
        detail: "■背景・課題\n働く女性の多くが生理症状で仕事に影響を受けますが、県内の生理休暇取得率は令和7年度で1.1%。上司が男性だと言い出しにくい、周囲に取得者がいないと申請しづらい雰囲気が背景です。\n■セミナーの内容\n①座学研修（女性特有の健康課題の基礎知識）②先進企業の事例紹介 ③疑似体験（電極パッドで下腹部の締め付け感を体験）④グループワーク（支援策を協議）\n■日程\n前期は9月8日〜17日に県内各地で実施（申込8月末まで・無料）。後期は11月予定。\n■知事の体験・ねらい\n知事も昨年10月、沖縄の九州地方知事会で疑似体験。「生理休暇の取得は女性の当然の権利」という理解を広げ、生産年齢人口が減る中での女性活躍を企業の成長にもつなげるとして、積極参加を呼びかけ。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 2,
        title: "職員倫理規則の改正の内容（現行ルール・通知の反映・親睦会）",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "職員倫理規則の改正と新しい条例について、検討の背景と、いまの作成の進み具合を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "職員が不当な働きかけに萎縮せず、公正に職務を行える環境をつくるためのものです。倫理規則の改正はできるだけ速やかに、新条例は内容をよく精査して制定を目指します。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "具体的なルールは。利害関係者との付き合いで禁じられていることは何ですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "現在の倫理規程では、事業者との間で金品の受け取り禁止、接待の禁止、割り勘でない飲食の禁止などを定めています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "6月1日の総務部長通知の内容は、規則に明記されるのですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "はい。通知で示した内容を規則に落とし込むことを検討しています。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "通知の趣旨を踏まえ、規則本体に具体的に規定する方向で作業しています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "部課長会など親睦会からの支出禁止も規則に盛り込みますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "職員倫理規則と任意団体の申し合わせの役割を整理しながら検討しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 3,
        title: "新条例の全体像と対象",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "条例は禁止行為を列挙する形ですか。相談体制なども含みますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "目的・定義・禁止行為に加え、職員が相談できる体制や、違反時の対応措置なども盛り込む方向で検討中です。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "新条例はハラスメント防止条例のようなものですか。全体像を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "「福岡県職員に対する優位な地位または権限を利用した不当な要求等の防止に関する条例」をイメージしています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "条例が対象とする行為者は議員ですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "議員だけでなく、事業主や団体、特別職なども対象に含めて検討しています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "いまの倫理規則の対象に、議員は含まれていますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "現在は含んでいません。改正で「及び議員」と加えるか、項を立てるかを検討しています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "事業者向けの禁止事項を、議員にも適用するのですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "その方向を含めて検討しています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "「全国初」という根拠は。都道府県の単位ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "都道府県の単位で、議員を含めた倫理規程を設けるのは全国初と認識しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "「不当な要求」の定義・政治活動・口利きの扱い",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "条例で想定する「不当な要求」とは、具体的にどのようなものですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "優位な地位や権限を背景に、職員へ不適切な便宜や特別な取り計らいを求める行為を想定しています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "パーティー券の配付のような「無言の圧力」も対象になり得ますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "直接の要求だけでなく、職員が圧力と受け止める行為も含めて幅広く検討します。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "「口利き」行為はどう定義しますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "議員などが権限に基づく影響力を用いて、職員に特定の取り計らいを求める行為を念頭に置いています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "政治資金パーティーへの参加自粛をルール化しますか。職員の政治活動の自由との関係は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "憲法が保障する政治信条の自由を侵害しないよう、慎重に対応します。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "「不当な要求」の定義が曖昧なまま、実態調査もせずに進めるのですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "各部局の意見も聞きながら進めます。個別列挙が難しい部分は包括的な表現で対応します。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "定義は包括的な表現を用いつつ、運用の中で具体化していく考えです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "金銭授受疑惑と第三者委員会について",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "県議会が設置する第三者委員会について、日弁連ガイドラインに基づく調査方式を知事はどう評価しますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "公平・公正・透明性の観点から適切な方式だと考えます。しっかり事実解明が進むことを期待します。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "県議会の海外視察経費の公表について",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "議会による経費公表が遅れた理由と、知事の受け止めを教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "事務作業に時間を要したと聞いています。残る1年分についても公表を求めていきます。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "知事が第三者委員会を設けたことは、議会への「手本」の意味がありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "手本という意識ではありません。透明性を重んじ、県民の信頼を得ることが何より大事だと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "最近の議会への厳しい発言は、対立も辞さない覚悟の表れですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "対立を望んではいません。正しい県政の実現が目標で、そのためには職員のモラルが重要です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "自民党県議団の立て直しについて",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "最大会派の自民党県議団に、会長辞任を受けてどのような指導力を期待しますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "リーダーシップと責任感を発揮していただくことを期待します。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "藏内議長の説明責任についてはどうお考えですか。ネパール出張の発言への批判も出ています。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "議長は県議会のトップとして説明責任を果たし、陣頭に立って問題の解明にあたることを期待します。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "執行部と議会の関係改革（根回し廃止など）について",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "プロジェクトチームで示した慣行見直し案（16項目）の内容と、議会側の反応を教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "根回しや事前調整を廃止し、確定した事実は同時に公表することなどを提案しました。基本的に理解は得られています。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "根回し廃止で、9月議会への影響や懸念にはどう対応しますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "公の場での議論やきちんとした説明で対応します。記録を残し、情報公開の対象にしていきます。",
          },
          {
            speaker: "reporter",
            speaker_name: null,
            content: "倫理規則の改正は、新しい条例ですか、既存条例の改正ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "倫理条例の改正というより、規則の改正が具体的な形になります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "知事自身の責任認識について",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "なれ合いや忖度が進んだことに、副知事時代からの関係づくりをしてきた知事自身の責任は。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "反省しています。ワンヘルスや海外活動の政策的な意義は認めつつ、外形的な改善を図り、行政改革審議会で検証していきます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "副首都連絡会議について",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: null,
            content: "副首都連絡会議の狙いと機能を教えてください。部長・局長レベルの新しい組織構想とのことですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これまでの事務方レベルから部局長レベルに引き上げます。福岡市・北九州市の両市長と意思を示し合う場も設けます。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-08-21",
    title: "令和8年8月 知事定例記者会見（8月21日）",
    held_at: "2026-08-21",
    youtube_url: null,
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "学校給食に「博多和牛」「福岡有明のり」が登場します",
        summary:
          "県産ブランド農林水産物の「博多和牛」と「福岡有明のり」が学校給食に登場します。県内60市町村すべての公立小中学校・義務教育学校・特別支援学校が対象で、博多和牛は1,023校（学校数ベースで約97%）、福岡有明のりは約91%のカバー率です。9月2日の行橋市を皮切りに順次提供します。あわせて生産現場を取材した食育動画を制作し、こどもたちの農林水産業への関心と理解を高めます。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/295998.pdf",
        detail:
          "■背景\n生産者からは「丹精込めて育てた農林水産物をこどもたちに給食で食べてもらい、地元食材のファンになってほしい」、栄養教諭からは「予算の制約が厳しくブランド食材の導入は難しいが、生産者の思いに触れる食育に取り組みたい」という声がありました。\n■対象・規模\n県内全域の公立小中学校・義務教育学校・特別支援学校が対象。県内60市町村すべてで実施予定で、博多和牛は1,023校（学校数ベースで約97%）、福岡有明のりは約91%のカバー率です。希望する学校があれば随時追加します。\n■開始時期\n博多和牛は9月2日の行橋市を皮切りに、順次学校給食に登場します。\n■食育動画\n生産現場を取材したドキュメンタリー調の動画を制作します。牛と向き合い大切に飼育する生産者の姿勢や、厳寒の夜に船を出すのりの収穫の様子を、生産者自身の言葉で伝えます。牛ふんを田畑の肥料にし、県産米の稲わらが牛の飼料になる循環や、山の栄養分が海に届いてのりを育む自然のつながりも学んでもらいます。\n■ねらい\n県産ブランド農林水産物のおいしさを知ってもらい地産地消を進めるとともに、生産者や食べ物への感謝の気持ちを育みます。県域全体でこどもたちの県産農林水産業への興味・関心を高め、福岡の豊かな食文化と農林水産業の大切さを次の世代に伝えていきます。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "サステナEVリースの募集開始（軽自動車のEVを追加）",
        summary:
          "バッテリー性能を確認・保証した中古EVを貸し出す「サステナEVリース」の募集を8月21日から開始します。昨年度はわずか4日間で募集枠30台を超える申込みがあり、軽EVを求める声も多かったことから、今年度は自治体として全国で初めて軽自動車のEVをラインナップに追加します。リース期間も3年から4年に延長し、再リースも可能にします。中古EVの約8割が海外に流出している現状を改め、経済安全保障と脱炭素化の両立につなげる狙いです。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/295999.pdf",
        detail:
          "■サステナEVとは\nリース前にバッテリー性能に問題がないことを確認し、さらにリース期間中の保証を付けることで、バッテリーへの不安を払拭した中古EVをリースする事業です。県が全国に先駆けて昨年度から実施しています。\n■昨年度の実績\n募集開始からわずか4日間で、募集枠30台を超える申込みがありました。県民が安心して乗れるEVを強く求めていること、中古EVの海外流出抑制に手応えがあることが分かりました。\n■今年度の拡充\n個人・法人向けに、自治体として全国で初めて軽自動車のEVをラインナップに追加します。リース期間は昨年度の3年から4年に延長し、状態がよければ再リースもできるようにします。\n■事業の意義\nEVに必須のレアメタルは我が国ではほぼ海外に依存する一方、国内には資源循環の仕組みが構築されておらず、中古EVの約8割が輸出され、リチウムなどのレアメタルが流出しています。経済安全保障上の喫緊の課題であり、この事業は単なるリース事業ではなく、中古EVマーケットを活性化させて国内の資源循環ビジネスを促す第一歩と位置づけています。\n■実施体制\n令和6年に立ち上げたEVバッテリー資源循環の枠組み「GBNet福岡」の構成員である株式会社イデックスオートジャパンに委託して実施します。リース期間満了後のEVは、使用済みEVバッテリーの資源循環「福岡モデル」に引き渡され、リユース・リサイクルバッテリーに活用されます。\n■展示\n会見後、県庁南側の玄関前でサステナEVを展示します。試乗も可能です。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "令和8年熊本地震による被害に係る職員の派遣について",
        summary:
          "7月28日に発生した令和8年熊本地震について、県は対口支援として宇土市を担当し支援を続けています。新たに熊本県から、県庁舎や高等学校などの公共施設の復旧を支援する職員派遣の要請があり、建築職3名・電気職1名の計4名を8月24日から当面1か月程度派遣します。被災した施設の応急修繕、未実施の調査、復旧に向けた設計、工事発注の準備などを支援します。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/296000.pdf",
        detail:
          "■これまでの支援\n7月28日に発生した令和8年熊本地震では、隣県の熊本県で多くの尊い人命が失われ、甚大な被害に見舞われています。県は対口支援として宇土市を担当しています。知事は8月5日に宇土市と熊本県庁を訪問し、人的・物的両面の支援について、木村知事と宇土市長から感謝の言葉を受けました。\n■新たな派遣\n熊本県から、県の庁舎や高等学校などの公共施設の復旧を支援する職員を派遣してほしいとの応援要請がありました。これに応え、建築職3名・電気職1名の計4名を8月24日（月曜日）から当面1か月程度派遣します。\n■支援内容\n被災した庁舎や学校等の公共施設の応急修繕、まだ調査ができていない施設の調査、復旧に向けた設計、工事発注の準備などを支援します。1日も早く被災地の皆様が普段の日常生活に戻れるよう、福岡県として熊本県をしっかりと支えていきます。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 3,
        title: "ワンヘルス事業の凍結について（追加分）",
        summary:
          "8月12日に発表したワンヘルス事業の凍結について、着手済みとしていた事業の中身を再度調査した結果、追加で凍結する事業がまとまりました。「ワンヘルスの森づくり推進費」のうち、森林浴ガイドナビゲーションシステムの開発、四王寺県民の森の愛玩動物とのふれあいスペース工事、ビジターセンター建て替えに向けた仮設管理事務所の設置の3事業の実施を見合わせます。先般報告した約1,800万円と合わせ、見合わせる総額は約1億3,000万円になります。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/296001.pdf",
        detail:
          "■経緯\n8月12日、知事は行政改革審議会への諮問を表明し、提言が出るまでの期間、未着手または契約前のワンヘルス事業を凍結すると発表しました（当時の凍結額は約1,800万円）。その後、着手済みとされていた事業についても中身を精査し、関係者との協議を進めた結果、追加で凍結する事業がまとまりました。\n■追加で実施を見合わせる3事業（ワンヘルスの森づくり推進費）\n(1)動植物などを音声やARで案内する森林浴ガイドナビゲーションシステムの開発\n(2)四王寺県民の森に愛玩動物とのふれあいスペースを整備する工事\n(3)築50年以上が経過し老朽化したビジターセンターの建て替えに向けた仮設管理事務所の設置（新たなビジターセンターの内容等を今後の状況に応じて再検討する可能性があるため）\nふれあいスペースと仮設管理事務所については、まだ工事に係る入札を行っていないため、工事を見合わせることとしました。\n■凍結額\n先般報告した約1,800万円と合わせると、見合わせる事業の総額は約1億3,000万円になります。\n■今後\n行政改革審議会で今後のワンヘルス施策・事業の進め方について審議・提言をいただき、それを踏まえて、今後のワンヘルス施策をどのようにしていくのか検討を進めます。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 4,
        title: "節水の呼びかけ",
        summary:
          "今年は梅雨明けが平年より10日ほど早く、その後ほとんど雨が降っていません。朝倉では28日間降水がなく、8月の月間降水量は平年の3.4%にとどまっています。福岡都市圏と筑後地域の水がめである江川・寺内・小石原川の3ダムの貯水率は、8月20日時点で41.1%と、昨年同日の74.9%を大きく下回っています。減圧給水や給水制限もあり得る状況のため、日頃からの節水をお願いします。",
        material_url: null,
        detail:
          "■状況\n今年は梅雨明けが平年より10日ほど早く、その後ほとんど雨が降っていません。朝倉では28日間まったく雨が降っておらず、8月の月間降水量は平年の3.4%にとどまっています。\n■ダムの貯水率\n福岡都市圏と筑後地域の貴重な水がめである朝倉の3ダム（江川ダム・寺内ダム・小石原川ダム）の貯水率は急激に低下し、8月20日時点で41.1%です。昨年の8月20日は74.9%、過去3年は75.7%で、3割以上少なくなっています。これら3ダムの水は、地域の農業用水、県民の生活用水・水道用水、福岡市および近隣市町の水道用水に使われています。\n■今後の見通し\n当面まとまった雨は期待できないという予報が出ており、この状況が続けば、7月まで実施されていた水道水の減圧給水を考えざるを得ません。さらに続けば、厳しい給水制限が行われる可能性もあります。\n■節水のお願い\nシャワーは流しっ放しにせず、不要なときは止めてください（1分間止めるだけで約12リットルの節約になります）。トイレの洗浄レバー・洗浄スイッチは大と小を使い分けてください（すべて大で流す場合と比べ、1回当たり2リットルの節水になります）。こまめな取組一つ一つが、トータルでは大きな節水につながります。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 5,
        title: "飲酒運転撲滅に向けた呼びかけ",
        summary:
          "海の中道大橋で幼いこども3人の命が奪われた飲酒運転事故から、8月25日で20年を迎えます。県は平成24年に飲酒運転撲滅条例を制定し、撲滅宣言をする企業・店舗の拡大、検挙者へのアルコール依存症の受診指導、飲酒運転を見かけた際の110番通報の義務づけの周知などを進めてきました。それでも昨年は96件の飲酒運転事故が発生しています。8月25日の県民大会で、ご遺族とともに撲滅を訴えます。",
        material_url: null,
        detail:
          "■20年の節目\n海の中道大橋で幼いこども3人の命が奪われた飲酒運転事故から、8月25日で20年を迎えます。どんなに月日が流れても、あの夜のことを決して忘れてはなりません。\n■これまでの取組\n県は平成24年に飲酒運転撲滅条例を制定し、飲酒運転撲滅を宣言する企業や店舗の拡大、飲酒運転で検挙された者に対するアルコール依存症の受診指導、飲酒運転を見かけた際の110番通報が義務づけられていることの周知など、社会全体の力で飲酒運転をなくす取組を進めてきました。\n■現状\nしかし残念ながら、昨年は96件の飲酒運転事故が発生しており、飲酒運転ゼロにはほど遠い状況です。飲酒運転は尊い命と希望ある未来を一瞬で奪い、被害者のご家族に消えることのない深い悲しみを残す、重大かつ悪質な犯罪です。\n■呼びかけ\n「これくらいはいいだろう」「自分は大丈夫だろう」という甘い考えは捨ててください。飲酒運転ではないかと思う車や自転車を見かけたら、迷わず110番通報を。その行動が悲惨な事故を防ぎ、尊い命を救うことにつながります。8月25日に開催する飲酒運転撲滅県民大会では、知事も決意を新たに、大沼かおりさんをはじめご遺族の方々と一緒に飲酒運転撲滅を訴えます。飲酒運転は「しない・させない・許さない・見逃さない」。県民みんなの力を合わせて福岡県から飲酒運転を追放しましょう。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "ワンヘルス事業を追加で凍結することになった経緯",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "ワンヘルスについてお尋ねします。今回新たに発表したことについて、凍結可能な事業を再度調査したとおっしゃっていましたが、再度調査を行った経緯、理由について教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "凍結すると申し上げたあの段階では、事業単位で見て3つほどの事業が凍結可能であるとなったわけですが、当然、既に事業に取り組んでいただいている県民の皆様、あるいは事業者の皆様に御迷惑をかけないような形で考えていかなければいけないということがあります。こういったことも踏まえて、詳細に事業の中身を改めて確認していく中で、予算事項名としては「ワンヘルスの森づくり推進費」という一つの大きな事項になっており、その中に今回凍結すると申しましたガイドナビゲーションシステムをつくる事業や、愛玩動物のふれあいスペースの工事などがありました。これについてはまだ発注をしていませんので、今の段階でストップすることは可能であると判断したところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "前回の発表にこれが入っていなかったのは、どういう理由でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "前回発表する段階においては予算事項名の単位で考えておりまして、ワンヘルスの森づくり推進費全体としては様々なほかの事業も含んでいますものですから、全体としては推進しておったということです。その中の工種別のものを、少し細かく再度チェックをかけたということになります。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "再度調査したのは、いつ頃の話ですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content:
              "今週に入りまして、改めてそういうものがないかということで関係課に確認いたしまして、そういう中で林業振興課の四王寺の森の事業がありましたので、発表いたしました。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "ワンヘルスの森については報道が出ていましたが、それを受けて再度調査をしたということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "ではないです。全体として、全庁的にワンヘルス関連施策と位置づけているものについて、再度確認を行っていただいたということです。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "今回、新たに加わったわけですけど、これ以上、凍結の範囲が広がることはもうない、調査は全て完了したという理解でよろしいでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content:
              "今のところ、やり方の見直しも含めて、どういう形で節減を進めていけるかを考えているところです。事項としてはそれぞれ着手済みですが、細部についてはこれからまた少しやり方などを工夫しながらやっていきますので、凍結という形で大きい額で出てくることはないと思います。ただ、細部について、事業の実施方法を見直してやり方を変えたとか、経費の節減という形で、基本的には精査して取り組んでいくことはあるかなと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "12日に発表したときも、凍結事業のほかの事業についても、そのやり方や施行方法、実施方法等を検討して、経費については最小限にとどめるよう工夫をしていると申し上げています。細かく事業の中を見ていくと小さなところはいろいろあると思いますが、今、課長が申しましたのは、実施する事業についても極力経費の節減に努力をしているということです。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "可能性としては、凍結の範囲がさらに広がることもあり得ると。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そうですね。予算について、そういうことで経費が圧縮できる可能性はまだあると思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "行政改革審議会への諮問スケジュール",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "行革審という話がありましたが、これの進捗やスケジュールで決まったことがあればお伺いしたいです。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "行革審については、実はこの後、11時に皆様方に資料を御提供するようにしておりますが、8月25日に行革審としては第3回目になります。この第3回目の行政改革審議会において、ワンヘルス施策について諮問を行い、審議を開始していただく予定としています。詳しくは11時にお配りする資料の中にあります。この諮問に当たっては、私も当然25日には出席をして、会長に諮問書を手渡ししてお願いをすることとなります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "公用車へのアルコール検知装置の導入",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content:
              "海の中道事故の関係ですが、福岡市では公用車に息を吹きかけてアルコールが検知されるとエンジンがかからない装置を導入されています。県で導入するお考えがあればお聞かせいただいてよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "高島市長の会見を拝見いたしました。ああいう装置が導入されたときは精度がどうかという議論もありましたが、我々は今、公用車に乗る前にアルコール検知器でそれぞれ職員が検知をして、オーケーと確認をして乗るということをやっています。ただ、ああいう機具を公用車にも取りつけて、両方やってみてその誤差などを少し検証していくことは、私としてはやるべきではないかと考えていまして、今、検討を進めているところです。いきなり全部ではなく、福岡市さんもそのようですけど、その方式と我々が今やっている方式とで、データを少し見ていきたいなと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "知事選で争点となりながら見直しに至らなかった理由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "ワンヘルスに関しての質問ですが、ワンヘルス関連の事業は25日から見直すことになると思います。そもそもワンヘルスに関する批判は前回の知事選でも争点になっていたと思いますが、そこで徹底的な見直しなどをなぜできなかったのか、その点について知事はどのようにお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "選挙の際の争点といいますか、色々なお声もいただいた、そこは私も当然受け止めています。そういうことも受け止める中で、我々の反省点として申し上げますと、ワンヘルスは人々の、あるいはこれからのこどもたちの命を守っていく点でも非常に重要であり、その理念が重要なものであることは御理解いただきたいわけです。ただ、我々の進め方において、日本でも福岡でもワンヘルスがなかなか知られていない。こういうこともあって、従来からの継続事業や、主たる目的が違うもの、例えば非常に老朽化した保健環境研究所等を建て替えることはワンヘルスでなくてもやらなければいけないことですが、そういうものについてもワンヘルスという冠をつけて、認知度を上げていくことも少し考えて冠をつける。これがために、数年間にわたって総括すると関連予算が何十億円とか何百億円になるという御批判をいただいています。ワンヘルスとして区分をしてきたのは県ですから、その点については非常に反省をし、今年度もそうですが、ワンヘルスの関連施策をより絞り込んで整理しようということでやってまいりました。その事業それぞれについて、ワンヘルスだから何でも効果が見込めないとか、必要のない事業をやっているという思いはございません。そこは各部においても精査した上でやっています。しかしながら、今、ワンヘルスという名前やその事業について県民の皆様から疑念を持たれていることもありますので、今回、第三者の目で見ていただいて、本当にその施策が必要なものであるのか、また妥当な予算であるのか等々を審議していただき、御答申をいただく。それを踏まえて、我々としても改めてワンヘルス施策の在り方を根底から考えていきたいと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "知事選のときも、モニュメントなどワンヘルスに関して批判的な意見は結構あったと思いますが、当時からそういうところは意識されていらっしゃらなかったのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そうです。ただ、例えばモニュメントについても、実際の経過は私の知事就任前、前知事の時代にされたもので、かつワンヘルスモニュメントということで計画をされていたものではないです。私も改めて当時の経緯を聞きました。その後、結局、カーボンを素材として使っていることからゼロカーボンとつながるということで、ワンヘルスという冠をつけたという経緯がどうもあります。これも本来言えば、筑後広域公園を利用される方々のためのモニュメントといいますか、あるいはこどもたちが親しむような設備・施設ということで計画をされておったと。様々な御批判、御議論があり、その中には我々のこういったことの説明不足も多々ありますので、今回の行革審の中で改めてきちっと説明をさせていただき、御意見を賜りたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "モニュメント整備の経緯と決裁の流れの見直し",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "モニュメントの経緯については、私は当時、問題になっている感覚がなかったのですが、知事はもともとどういう認識で、もともとどういう計画だったと。モニュメントを立てる経緯はどういう経緯だったんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "完成したのは、私が知事に就任して1年ちょっとぐらいのときですか。オープニングには行ったわけです。それが、大きな枠的な公園整備事業の中での一つの工事、施設設備の整備として取り扱われてきたと聞いていました。ただ、それがどのような議論で、外部の有識者の方を入れた中で、ああいう公園における設備の整備の必要性を認められた上で進めたという記録になっていますので、そこはそういうことなのか。改めて、私も最近その経緯について説明を受けたところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "計上していたのは県土整備事務所の予算でしたね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "建築都市部の公園整備の予算ですが、建築都市部は事業実施の出先を持ちません。建築確認申請などはやりますけど、ああいう公園とか街路、そういった工事は県土整備部の県土整備事務所に予算を流して、県土整備事務所の権限の中でやっていただく。ただ、全体の経過は公園整備の計画の中で議論したものでありますから、当然、建築都市部もそこは分かっていたと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "県土整備の予算の話が出ましたが、そういう予算の枠があることで、県土整備の予算に関して本庁でなかなかチェックしにくいとか、精査しにくいとか、そういう側面はあるんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "結局、これは事務決裁といいますか、決裁権限の問題になるわけですが、こういう公園の施設設備の整備について、県土整備事務所に全て委ねていたことがあったようです。それで、私もこのモニュメントが問題になって、一体どこで決められたんだと。モニュメントが計画されていた6年前、そういうときから今回聞いたんですけど、まずは知事選の中でもああいう議論になったということで、一体どこの段階でこの工事の施工を決めていたのか、改めて聞き取りをしまして、そういう予算の流れ、事業執行の流れを確認しました。それですぐ、その段階で、1年以上前になりますが、公園整備についても、普通の園路を整備するといった通常的なものはともかく、大きな構造物については事務所長の判断のみで決裁をすることはなく、全て建築都市部の部長の下に協議を上げて決裁をしていくことで進めるようにと、当時の建築都市部長に指示をし、今そういう流れでやっていると思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "藏内議長のコメントへの受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content:
              "ワンヘルスの関連でお伺いします。知事が12日にぶら下がり取材で一時凍結した翌日に、議長がコメントを出されました。そこでは「ワンヘルスは国策になっている」「知事が提唱されたワンヘルスのダボス会議は来年も引き続き開催できるよう頑張ってまいります」「早期に必要な事業は再開されることを望みます」というコメントが出されています。このコメントに対する知事の受け止めをお伺いできますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "藏内さんは科学者であり、また獣医学の専門家であり、そして、このワンヘルスを医師会、獣医師会とともに推進をしてきた中での中心的な方でいらっしゃいます。ワンヘルスの理念をより広めて、人々の命や健康を守っていくという強い思いを持っていらっしゃると思います。そういったことから、私としては今現在、ワンヘルスそのものを云々と言っているわけではありません。我々のワンヘルスの施策、事業の進め方、あるいは予算の配分、区分の在り方について、行革審においてしっかりと議論をしていただき、答申をいただく。その上で新しいことに進むべきだと考えて凍結を申し上げたのでありまして、藏内議長の「早く結論が出て、またワンヘルスの取組が再開されることを望む」というお気持ちは、そういうことで表明されたんだと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "行革審の委員構成と大任町長が委員であること",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "ワンヘルスの行革審について、改めて行革審のメンバーについて、選定理由などをお伺いできますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "まず、行革審は今回3回目でありますように、行政改革審議会のメンバーはもともとありまして、このワンヘルスについて新たにメンバーを選定したのは、現段階ではありません。ただ、今後、これは行革審の中で御議論いただくことかなと思いますが、事が専門的な分野にも関わりますので、参考人として専門家に加わっていただくとか、色々な形で、今後どういうメンバー構成とか、あるいは臨時的なメンバーを入れることで進められるか、これは行革審で今後検討されると思います。ベースとなるメンバーについては、担当から御説明します。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content:
              "行革審につきましては、ホームページでも公開しているんですけど、15名で構成しています。県行政の効果的、効率的な運営のために、各界から専門家の方を選任しています。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "追加で、そのメンバーについて、メンバーの中には公共工事の入札結果を公表しないことで疑惑のある大任町の永原町長がいると思います。そういった疑惑のある方がメンバーにいるところが、知事としては適切な判断ができるのか、そういったところはどのように捉えていらっしゃいますでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content:
              "各界から専門家の方をお呼びする中で、県行政は市町村行政と密接に関係してまいりますので、市長会及び町村会、それぞれに委員の推薦を依頼した結果、今年度から町村会推薦の方で、永原町長に入ってもらうという経緯です。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "そのことについての知事の受け止め、お考えをお伺いできればと思っているのですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今現在も大任町は公共工事を公表されていないですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content: "今は、公表されていると伺っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "これまでの経緯で、そういった様々な疑惑のあるような方がいることについてのお考えを。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "色々なことが大任町について報道もされていましたが、しかし、長い経験もおありの町長でいらっしゃいますし、また、町村会の会長も務めていらっしゃった、非常に見識豊かな方であると思います。ただ一方、そういう疑惑といいますか、色々な問題があったことは事実でしょうが、現段階において町長としてお務めであり、また、公共工事の結果の公表、入札結果の公表等についても改められていると認識をしています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "ワンヘルスの森事業と行革審の結論の関係",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "ワンヘルスの森事業について、これもほかの事業と同様、あくまでこの事業は行革審の結果が出るまで止めるということで、行革審の結果に関わらず、必要性などを考えて特段見直すということではないのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "行革審で御審議いただいた上で、その必要性等も御議論いただくことになります。その上で、これは必要ないという判断があれば、当然、取りやめることになると思います。内容的には、老朽化した県民の皆様のビジターセンターの建て替え等も含まれていますので、その中身によって色々な判断をしていくべきかなと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "行革審の審議対象の範囲とワンヘルス推進計画",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "行革審の対象ですが、これはワンヘルス関連予算だけなのか、それ以外も、例えば行動計画に入っているものは全て含むのか、それ以外も含むということなのか、これはいかがでしょう。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content:
              "議論の対象となるものにつきましても、今後、行革審で会長、副会長の下でお考えといいますか、方針などが整備されると思います。今の段階では何も決まってはいません。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そもそも本県において、令和2年に議員提案によってワンヘルスの推進条例が定められ、その条例の中で、県は推進計画をつくって施策、事業を推進すべしとなっています。この条例にのっとって進めてきたことがあります。そういう経緯も含めて、まずは行革審の委員の皆様方には御説明をしていかなければいけないと思っています。当然、我々も凍結する中で、予算はあまりかかりませんけど、次期推進計画をつくる時期になっていますから、この推進計画の策定も行革審の御結論をいただくまでは行わないことにしています。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "先ほど、西日本新聞さんの質問にあったモニュメントは、ワンヘルス関連予算ではないと理解しているんですけど、それは行革審の対象に含むのか、含まないのか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "したいと思います。先ほどお話があったように、今、様々にワンヘルスの政策や事業について県民の皆様から疑問を持たれている。その中の大きな一つが筑後広域公園のモニュメントでありますので、これについては当然、行革審の中でも、その経緯も含めて御説明をし、審議をしていただきたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "経緯だけではなくて、かかった費用の妥当性も。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "行革審の目的とワンヘルス施策の位置づけ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "先日のぶら下がりと今日の会見をお伺いしていても、ワンヘルスの取組は重要であって、行革審の結論が出て進めていいということであれば今後も進めていきたいと知事はお考えなのかなと感じています。行革審の目的も、ワンヘルスが必要かどうかよりは、ワンヘルス施策のどこまでを冠をつけて進めるかを体系的に整理してほしい、そこが目的なのかなと感じるのですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "まさに、おっしゃるとおりです。ワンヘルスについては、世界的にも今、推進されていて、日本においてもこれから政府としても進めていくという方針であり、我々はその先駆け的に取り組んできたと思っています。何と言っても、コロナのような悲惨なことを繰り返してはならないわけですから、そのことを考えたときに、我々が地方団体としても国と連携しながら、どういうところをとがらせてやっていくべきなのか、当然、県民の皆様方のワンヘルスに対する理解も求めながら、どのように展開していくべきなのか、このことを行革審の皆様方からの御意見もしっかり伺いたいと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "半分意見みたいになってしまって申し訳ないですけど、あくまで私の感覚ですが、何でもかんでもワンヘルスの冠をつけて進めたことが批判されているというよりは、ワンヘルスを進めてきたことで県民にどういう利益があったのかが見えづらい、そこが批判されているのかなと感じるんです。それはいかがですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "もちろん、それもあると言ったら失礼ですけど、それも大きな問題であると思います。SDGsもそうですけど似たようなところがあって、これをやってすぐに効果が出る、地球環境保全等の問題もそうですが、というのはなかなかないわけです。ただ、その取組によってどういうことを目指し、どういうことを我々は進めていこうとするのか、もっと分かりやすく県民の皆様にも説明をしていかなければいけないと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "福岡の取組で、国も所信表明に織り込まれたり、変化があることは事実で、逆に言えば、国が取り組むことで福岡県の役割はある種終わったと言えなくはないのかなと思いますが、それについてはいかがでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "ただ、国がどのようなことに取り組んでいくのか、まだ、これが見えないところはあります。我々の地域は、九州知事会でも国に申し上げているように、人獣共通感染症の発生リスクが極めて高いアジアに近接をしていて、その出入口に、特に福岡などはなっているわけです。こういうところにおいて、そういった対策をしっかりと科学的に考えていく、とっていくことは重要であると知事会としても申し上げているところなので、それは我々の地域の特性も考えてやっていきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "凍結するワンヘルスの森事業の着手予定時期",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "細かくて恐縮ですけど、凍結すると発表されたワンヘルスの森についてですが、一番早いもので、事業はいつ頃から着手する予定だったんですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "林業振興課",
            content:
              "既に発注したものがいつ頃かということでよろしいですか。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "発注はしているわけですね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "発注しているのもあるし、まだ工事なんかは発注していないです。だから、そこは止める。",
          },
          {
            speaker: "secretariat",
            speaker_name: "林業振興課",
            content: "発注していないものを止めるということです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "ということですね。発注はもうしていて、これから工事とかはいつ頃、発注する予定でしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "林業振興課",
            content: "そこはまだ分かりません。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今年度中にやる予定だったんでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "林業振興課",
            content: "そうですね。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "森林浴モニターツアーの実施と謝金の考え方",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "ワンヘルス事業について、ワンヘルスの森の森林浴モニターツアーは実施予定でよろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "モニターツアーにつきましては、TNCさんでも報道していただいているところでありますけど、まず、これは何か、少し御説明いたします。森林浴モニターツアーと割となじみやすい名前で言っていますが、結局これは、森林浴の医学的な、生理学的な効果を実証するという一種の治験です。森林浴というと一般的に体にいいんだろうと、我々も行って爽やかな空気を吸って、それはあるわけですけど、ただ、一概に森林浴といいましても、森の態様とか、そこに植わっている木、あるいは森がどれぐらいの高さにあるものとか、そういった色々な条件によって効果も変わってきます。こういったことから、林野庁も昭和57年から森林浴を提唱されていますけど、そういう中で平成16年度ぐらいから、複数の場所で森林浴の効果を科学的に実証するという取組を進めています。今回も我々は、四王寺県民の森、ワンヘルスの森という愛称をつけていますが、そこにおける森林浴の効果を実証しようということです。これについて、契約は既に6月でしたかね。",
          },
          {
            speaker: "secretariat",
            speaker_name: "林業振興課",
            content: "6月です。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "委託契約が6月に締結されていまして、今、参加者を募集という段階に入っていますので、これについては実施をしたいと考えています。では、このモニターツアーとか実証で何をやるのか、少し詳しく御説明します。参加された方は大体30人を予定していまして、30人を15人ずつ2グループに分けます。そして2泊3日、拘束をする形になります。四王寺県民の森と街中、都会の雑踏を、それぞれ15人ずつ交互に歩いていただく。そして、血液検査、心理検査を受けていただく。こういうことをやります。このデータを正確に取るために、参加者の方30人全員、食事内容あるいは就寝時間を統一して管理します。この必要があります。これを3日間にわたって行い、30人の方には3日間にわたって終日拘束をさせていただくということです。こういうことで、1日当たり1万1,000円の謝金をお払いすることになっています。この実証内容、それに対する謝金の額につきましては、日本医科大学中央倫理委員会にお諮りしまして、適正であるという判断をいただいています。それから、林野庁が過去、平成17年から19年の間に実施した実績を見てみますと、この当時も謝金は本件と同様に1日当たり約1万1,000円となっていまして、大体、相場としてこれぐらいの謝金と考えているところです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "個別事業の妥当性と行革審の審議スケジュール",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content:
              "ワンヘルスの関連で伺いたいんですけど、知事は先ほど、県民から疑念を持たれているので第三者で妥当な予算化か審議していただくという言葉で、説明不足な点もあったということもありました。これから、そういう審議も入ると思うんですけど、現時点での個別事業で見ていくと、知事の御認識としては、一定程度、妥当なものであったかという御認識を抱いているか、その辺の認識を伺えますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "当然、我々も予算化するに当たって議論を尽くして計上し、また、これについて議会での合意形成、御判断もいただいています。そういった事業については必要なものであると考えています。ただ、今おっしゃっていただいたように、説明不足であったり、360度、色々な観点から見ていただくこと。これは、我々、県として推進する立場で考えるのと、一種、離れていた立場から見ていたのとでは、また変わってくるところがあると思います。そういう意味で、第三者の行革審の皆様から客観的な目で見ていただいて、そして御意見をいただきたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content: "いつ頃までにという、スケジュール感ってあるんでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content: "回数等も、行革審で今後、考えられていきます。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信社",
            content:
              "遅くともここまでにというのも、それも完全に今後考えられていくのでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content:
              "回数ですとか終わりの時期とかも含めて、審議会で主体的に考えられます。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "さっきから、いろいろ御質問、御意見もあるように、かつて冠をつけてしまっていたことまで入れると、相当の事業数があるんです。ただ、そういうものは一旦整理をして、単に冠をつけていて、目的等を議論する必要のないものは御審議の対象ではなかろうと思います。そういうものは外していきながらやっていく。それでも、結構、説明を聞いていただいて、また、委員の中で御議論いただくのは時間がかかるかなと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "学校給食の課題と博多和牛を選んだ理由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content:
              "学校給食の「博多和牛」と「有明のり」の件で、今回、農林水産物の地産地消ということが狙いということなんですけど、学校給食の質の向上、最近、量が少ないとか、質の向上については皆さま関心を持っているところです。知事として、学校給食の現在の課題をどのように感じているか、どのように取り組みたいかというものがあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "給食は、こどもたちにいい食事を提供することで、給食の現場の栄養教諭の皆様はじめ、本当に努力をされ、苦労されていると思います。学校給食の無償化に当たって、当初、国が示した単価4,700円。私はこれに強く反発をいたしまして、全然実態からかけ離れていると申し上げた。私だけの話ではありませんが、知事会としても声を上げました。こういうことで、今、5,200円になっています。しかし先般、文部科学省においても、大臣にも申し上げたわけですけど、5,200円であっても、我々の県の平均で見ても、まだ足りないわけです。それから、無償化という言い方にも私は反発しました。抜本的な費用負担の軽減は分かるけど、無償化なのかと。ただ、無償化という言葉が歩いているので、市町村にしてみると、今さら保護者の皆さんから負担を取るのは非常にためらわれる。そういう中で、一方では食材等の物価高騰がある。この中で、本当に現場の皆さま方は苦労されていると思います。今回の事業は、経費負担を軽減するとか、そういう目的ではありませんが、我々の誇るおいしい農林水産物をこどもたちに食べてもらうことによって、こどもたちに農林水産業の大切さとか、あるいは食物に対する感謝を育んでいきたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content:
              "予算の制約がある中で、博多和牛を選ばれた理由については、やっぱりインパクトとかそういうことでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "インパクトというか、こどもたちが一番喜ぶだろうなと、正直言って。「おお、牛肉が出てきた」と喜ぶんじゃないかなというのが、正直な思いです。博多和牛だけじゃなくて、我々のところには、ブランド農林水産物をはじめ色々な県産食材があります。はかた地どりもあります、天然のお魚もあります。来年以降は、そういったものを主菜と副菜、組み合わせながらやっていく。例えば、今年は副菜が福岡有明のりですけど、来年は果物にしたいなと思っています。時期もあるし、色々な運搬の問題もあります。ですから、そういう中で、どんな果物が学校給食の現場においてこどもたちに喜んでもらえるのかなということは考えていきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "サステナEVで全国に先駆けられた背景",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content:
              "もう一点、サステナEVの件ですが、全国初の取り組みということで、福岡県が全国に先駆けて、こういった取組ができている背景。なぜ、全国に先駆けて福岡が取り組んでいけているのか、背景とか、例えば旗振り役の方がいらっしゃるのかとか、その辺りがあればお聞かせいただけるでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "旗振り役はいないですけど、福岡県として環境問題。これは、もちろん議論になっていますワンヘルスにも大きくつながるわけです。環境問題に、非常に我々取り組んできているわけです。一つには、私は小倉の出身ですけど、北九州は四大工業都市と呼ばれ、僕たちが小さい頃は小児ぜんそくのこどもがたくさんいて、僕の友達も非常に苦しんだ、そういう大気汚染。洞海湾は死の海だ、そんな状態だった。あれでいいのか。北九州市も、市民が立ち上がって、環境を、今、美しい環境にしてきた。同じようなことが県内各地にあります。こういう中で、環境を守っていかなければいけないということで県は取り組む。そういう中で、リサイクル総合研究事業化センターも立ち上げ、北九州市に置いています。色々な事業に取り組んできています。そういう中で、一つ、脱炭素化を考える取組の中で、サステナEVといいますか、GBNet福岡をつくろう。この中で福岡モデルをつくって、資源循環システムをつくっていこうということです。そこをまずやったんです。しかし、見てみると中古車がない。何でだとなりますと、中古EVがほとんど海外に出されているということなんです。出された中古EVのレアメタルを、今度は高い値段で日本が買わなきゃならない。今、中国との関係もありますが、レアメタル、レアアースの問題も取り沙汰されている。環境問題と同時に、経済安全保障を考えたときに、一方で、そういう状態にあるから、中古EVのマーケットは、全然、日本は活性化していない。これを、やっぱりつくっていかなきゃいけないということから、我々は取り組んでいます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "海外活動・部課長会に関する第三者委員会の進捗",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content:
              "海外活動や部課長会に対して、第三者委員会の設置を表明されていると思うんですけど、これの進捗状況、最新の見通しなどを教えていただけますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "海外活動と部課長会、いずれも福岡県弁護士会にお願いをしています。7月28日に、いずれも第三者委員会の委員となっていただく弁護士の推薦を正式に依頼しました。今、その人選を行っていただいています。加えて、海外活動の件につきましては、その後、7月30日に県議会の海外活動も我々の第三者委員会で対象とすることとしましたので、弁護士会には、これも追加して取り扱っていただかないといけないので、それに必要な人数とか適任な方を選んでいただくということで、今しています。今現在、弁護士会で結構な人数になると思います。調査をされる弁護士の方、委員の方と補助に当たる弁護士の方、チームを組んでやっていくとなりますと、3人、4人の話ではないと伺っていまして、かなりの人数になるということで、今、鋭意人選をしているという御回答をいただいています。極力、我々もと思いますが、こちらから、ああして、こうしてと言うわけにいきませんので、今、それをお待ちしているところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "開始の見通しは、全くまだ立ってないということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "でも、弁護士会も鋭意、今、取り組んでいただいているので、月内にはある程度、弁護士会とお話ができるのではないかと思います。ただ、その人選ができたとしても、これは弁護士会の、日弁連のガイドラインがあります。それと、我々の委託するに当たっての設置要綱を決めないといけない。このガイドラインと設置要綱との整合性を取る必要があります。ですから、我々の設置要綱を弁護士会に、その段階で委員となる方々にお見せをして、御承認をいただければ、我々、設置要綱を定めて、そこから契約をする。しかも、この契約は、個別の弁護士の方と、例えば10人いらっしゃれば10人の方と個別の契約をしていくことになる。そういう手続が必要になってまいります。その上で、弁護士会でどういうスケジュール、いつから始めて、どういう段取りでやっていくということが決められていくと思います。そこから先は、我々がいつまでにとか言うことは適切ではないと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "県議会をめぐる問題が福岡県に与える影響",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content:
              "県議会の問題ですけど、色々な問題が明らかになってきて、全国的にも報道されるような状況が1か月以上続いている状況ですけど、この問題が中々収束しないことによる福岡県への影響といいますか、魅力度とかプレゼンすることも含めて、何か心配されていることがあればお伺いできればと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "様々な問題が、1か月とおっしゃいましたが、県と県議会との関係において言えば、この春からですね、具体的に。特にこの1か月とおっしゃっているのは、多分、議会の金銭受領疑惑かなと思うんですが、こういったことで福岡県のイメージが傷つけられたのは事実だと思います。極めて憂慮すべき事態であり、残念にも思い、また、このような事態になっていることについては、本当に県民の皆様にお詫びを申し上げたいと思っております。そういう中で、副首都の問題等も言われておりますけど、こういう問題が、今後の県の発展にとって、支障になることがあってはならんと思います。昨日も申し上げましたけど、福岡県には大きな可能性、ポテンシャルがあると思います。それは、皆さんも同じ思いを持っていただいている。そして、新しいことに挑戦していく力があると思っております。そして、県民の皆様方に、福岡に住んでよかったと思っていただけるような県にしていかなければいけないわけです。こういった県の発展、あるいは県民の皆様方の安心が、この県政に対する信頼の揺らぎによって止まることはあってはならないわけです。私は、こういったことのためにも、断固たる決意を持って実態を明らかにして、県民の皆様のための県政にしていく。県政の抜本的な改革を断行していく、この決意であります。この福岡県政、特に県議会との間の問題を、この機会に、地方自治の本来の姿、二元代表制の原点に立ち返って、当然対等な関係であり、正しい関係に正していかなければいけない。その下で、相手が誰であっても臆することなく意見を闘わせ、県民のために何がいいことなのか、何をやるべきなのか、様々な政策事業の議論をやって、いい答えを、結論を導き出す。その当たり前の姿をつくっていかなければいけないと。そしてその中で、福岡県政を県民のためのよりよい県政にしていくと、この考え方で、今、取組をやっております。",
          },
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content:
              "この問題、県外の知事さんと、この問題を何かお話されたことがありましたら教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "全国知事会とか、色々な場で他府県知事ともお話をし、交流会等々もありますが、具体的に他府県知事から、どうこうというお話はありませんでした。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 23,
        title: "9月議会での議員とのやり取りの在り方",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "9月議会に向けて、始まったら、いろいろ議員と質疑やり取りすることになると思いますけど、先日、発表された調査の中での質問案、議員のを代筆していたりとか、横流しとか、そういうことは9月議会ではされないと思うのですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "当たり前です。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "例えば、議員の質問する内容について、数字とかデータとか、執行部から気を遣って確認とかもされていたと思うんですけど、どの程度、例えば趣旨確認の部分はするとか、議員とやり取りする予定なのか、それはどういうふうに考えてらっしゃいますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "これは各部門、まだまだ、何せ、40年ぐらいやってきたやり方を変えるぞと。最初の議会になりますので、職員の皆さんも非常に戸惑う、不安というか、戸惑っていることはあると思います。今、それを財政課でも、各部からどういう疑問があるのか、どうすればいいのか分からない、こういうのは全部挙げてくれと。それに対して、我々から指導していきたいと思っています。その中で、当然、その議事を円滑に進めていく上においては、必要なことがあります。例えば議案の説明、今までは根回しとも言われるようなことを数々行っていた。これはやりません。ただ、県議会の議事を運営する、県議会の責任を持っておられます議長、副議長、そして議会運営委員長。この方々には、我々の議案がどういう提案をされ、どういう趣旨、内容であるのか、これは説明が必要である。今までは、それ以外にも根回し的にやってきたわけです。こういうことは一切やりません。また、実際の質疑とか、あるいはそれ以前の議案、条例案も含め、予算も含め、色々な御質問もあろうかと思います。これは議会の調査権があるわけですから、これに対して、我々はきちんとお答えするものは答える。こちらから持ち込んで、どうぞよろしくということはしない。ただ、議会から必要な質問があれば、そこはお答えする。また大体、質問通告があります。ただ、そのときに、さっきおっしゃったように、データとか根拠法令とか制度とか、時々、ちょっと違っているときがあります。そういう場合は、我々、正しい認識、正しい基礎において質問していただかないと答弁ができませんので、そこについては御指摘をしていきたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 24,
        title: "藏内議長と「決別」したのかという認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "これまでも同種の質問が出ていて、改めて認識として確認したいですけど、藏内議長との関係性について、決別したというような報道が出ていて、知事の御認識としては、藏内議長と決別したと明言できるのか否かについて、どっちでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "藏内議長と決別したというか、藏内さんは、当然、現在は議会のトップである議長の議員であり、また議長でないとしても、議会の中での実力者といいますか、最重鎮でもいらっしゃる。また、色々な御経験、御知見をお持ちで、これまでも様々な政策提案等もされておられました、ワンヘルスも含めて。我々も、そういったことについては尊敬もしてきたところであります。ただ、今回、御指摘を受け、または疑念・不信を招いているのは、そういった中で過度な配慮があったのではないか、そういったことについて、それが結局、色々な議会との、さっきの質問の横流しも含め、そういった事案、事象を生んできていることを指摘されておりますと思っております。ここは、同じ認識でよろしいと思います。ただ、私はそういうことを生むような関係は、一切絶っていこうと申し上げております。このことは藏内さんであれ、あるいは議会のどなたであれ、これは一緒です。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content:
              "似たような質問で申し訳ないですけど、決別したというと、何か語弊がある、そういう認識なんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "私が決別と申し上げているのは、一つは我々の中での四十数年にわたる、色々な誤った意識に決別しなければいけない。もう一つの決別は、今、申し上げましたような県議会議員、藏内さんを含め、議会との悪しき慣例・慣行、過度な配慮を生むようなものと決別をする、このことが重要ではないでしょうか。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 25,
        title: "9月議会に臨む心構え",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "今の関連で、9月議会にどのような心構えで知事として臨まれるか、教えてください。議長が替わるかもしれないですとか、自民の会長が替わって、初めての県議会であったり、先日、動議があったように、かなり不透明なことも多い議会になるのかなと思いますけど、何かそこで懸念だったり、不安だったりはあるかどうかも含めて、お願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "議会において人事がどうなるのか、これは議会においてお考えになるところであり、私がどうこう申し上げることではないと思います。ただ、今のKBCさんの御質問もあったように、我々は、きちんとここで悪しき関係を絶って、県民の皆さんから見て、おかしい、歪んでいるという関係、こういうものは絶っていくと申し上げております。その上に立って、議会対応をやっていく。つまり、今まで、まだまだ職員、私も含めて、どういうふうに展開していくのか全く白紙ですから、分かりません。今まで、僕も県職員としても経験したことのない道です。ただ、これを福岡県として白紙の状態からつくっていく。先ほど申し上げましたことの繰り返しになりますけど、二元代表制の原点に立ち返って、我々は県と知事、執行部と県議会は対等の関係であり、その中において上下関係ではもちろんない。そして、誤った意識の下で過度な配慮を行ったり、そのことによって議会審議が歪められたり、あるいは県の施策において、県民の皆様に疑念を持たれることがあってはならんわけです。我々は政策を実行する立場であり、県議会はそれを審議する、それぞれの役割があります。それぞれの役割をきちんと果たしていく。そこで向き合うのが議会の場、本会議であり、委員会審議であり、そこに毅然として対応してまいりたいと思います。お答えすべきはお答えする。また、そういう意味からも、我々、職員自らもちゃんと律して、職員倫理規則を早急に改定していきます。また、職員に対する、優位な地位を利用した様々な圧力といいますか、働きかけ、これは議員だけには限りません。職員を守っていかなければ。このための条例も9月にお諮りしたいと思っています。それは一つのルールです。ルールであったり、仕組みです。それを整える。それと同時に、我々の色々なことを、一つずつ行動を変えていく。その中で意識を、デッキブラシで擦るように、間違ったものは洗い落として、そして新しくしていく。これを一つずつやっていかなきゃいけないと思います。この一つずつの積み重ねが、結果的には大きな構造改革になっていく。既に第一歩を始めているんですけど、色々なことを改革する。その議会との関係においては、県民の皆様の元に、見える形で出てくるのは9月の定例県議会が初めてのものになるかと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 26,
        title: "職員を守る条例の検討状況と匿名アンケート調査",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "あと、今、お話しいただいた職員を守るための条例についての検討状況、例えば名称だったり、何か議論が進んだ点があれば教えていただけますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今は、まだ検討状況にありますけど、議員を含め、その優位な立場を利用したものから職員を守っていくことになります。これを今、検討しているのは、実効性のある条例にしないといけない。理念条例では駄目なわけです。そうするためには、職務遂行の過程において、地位または影響力を利用した不当な要求等がこれまであったのかどうか、この実態を把握することが必要だと考えました。これは、何回か前の記者会見で読売新聞からの御提案があったと思っております。実態を調べるべきであろうと。我々もいろいろ議論をしまして、今、知事部局の本庁及び出先機関の所属長以上の職にある職員を対象として、匿名によるアンケート調査を実施いたしております。今後、この調査結果を踏まえて、現場の実態も把握・分析・検討して、その内容をこの条例案に盛り込んでいきたいと考えております。内容とか、あるいは提案時期については、できるだけ当初提案したいと思っておりますけど、何せ全国でも例のない、類のない条例になります。今、鋭意作業を進めております。準備が整い次第、皆さん方にもお知らせをしてまいります。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "条例案自体は、当初提案になるかどうかは別として、9月議会でというところは変わらないですかね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "はい。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "そのアンケートについては、これはいつ頃、調査結果がまとまる御予定で、その結果は公表していただけるのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "アンケートを、今週末までを報告期限にしております。来週、それを取りまとめることになろうかと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "結果が条例案に反映されるのは承知したのですけど、その結果は、何かリリースなりで公表いただけるのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "先ほど申しましたように、匿名での調査です。ただ、内容によっては個人が特定されかねない内容もあり得ますので、そこは十分配慮しながら、個人が特定されない形で集計して、公表させていただきたいと思っております。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 27,
        title: "臨時議会で決議案の採決が中止されたことへの受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content:
              "先日は、知事も参加されていた臨時議会で決議案が採決中止になったことについて、受け止めを伺えますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "既に各社にもお答えしていますので、繰り返しになるかもしれませんけど、17日の議事の展開、私も第一議会会議室の中におりましたが、非常に正直言って驚きました。しかし、結果については、議員の皆さんは、県民の皆さん方から大切な一票をもって付託を受けている。各々の県議会議員がそれぞれに責任を持って判断をした、その結果であると受け止めております。その結果について、知事から論評することは適切ではないと考えます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 28,
        title: "県議会が設置する第三者委員会の調査開始の見通し",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content:
              "冒頭に海外活動等、部課長会の第三者委のコメントをお伺いしました。同じく議会の第三者委も、17日にうまく固まった、決まったところで、その費用の契約は知事がなさるかと思うのですが、議会の第三者の調査の開始の目途であったり、あるいは依頼先であったり、知事のお耳に入っているところを、分かる限り教えていただけますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "議会の金銭授受疑惑ですね。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content:
              "そちらは、今、議会事務局が弁護士会に推薦依頼をして、そこと、今、調整していることは伺っておりますけど、それ以上のこと、いつ委員が決まるのかとか、いつから調査が始まるのか、そういったところは全く承知していないところです。まだ、委員も決まっていないようでございます。",
          },
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content: "それは、県の弁護士会でよろしいのでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "はい、県の弁護士会と聞いております。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-09-02",
    title: "令和8年9月 知事定例記者会見",
    held_at: "2026-09-02",
    youtube_url: null,
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "令和8年度9月補正予算の概要",
        summary:
          "9月補正予算の規模は86億9,800万円です。内訳は、安全安心の確保に19億1,800万円、次代を担う人材の育成に67億5,300万円、地域活性化に2,700万円。人材育成では、八女農業・小倉工業・宗像・博多青松の4校を高校教育改革の拠点校として創出するため、公立高等学校教育改革促進基金に64億8,000万円を積み立てます。なお、九州ふっこう応援割については補正予算の編成作業を進めており、まとまり次第、9月定例会に追加提案する考えです。",
        material_url: null,
        detail:
          "■規模と内訳\n総額86億9,800万円。安全安心の確保に19億1,800万円、次代を担う人材の育成に67億5,300万円、地域活性化に2,700万円。財源は国庫支出金や県債などの特定財源です。\n■安全安心の確保\n道路の舗装または橋梁の補修、港湾の航路の浚渫と岸壁補修、ダム設備の改良工事を実施します。また、春日市のクローバープラザでは、屋外通路の改修中に内部構造が想定と異なることが判明したため、これに応じた追加工事を行います。\n■次代を担う人材の育成（公立高等学校教育改革促進基金へ64億8,000万円を積み立て）\n高校教育改革を先導する拠点校として、八女農業高校・小倉工業高校・宗像高校・博多青松高校の4校を創出します。令和8年度から令和10年度までの間に必要な財源を基金に積み立て、各拠点校の創出に必要な施設設備の整備などを行います。\n・八女農業高校…八女茶の本場として、校内の製茶・抹茶工場を増築し、自走式草刈機などのスマート農業機械を導入。先端技術を活用した実践的な教育環境を整備し、地域農業を支える次世代人材を育成します。\n・小倉工業高校…先端技術を学べるアドバンスセンターを新築し、機械化実習棟の内部改造、教員のデジタル指導力向上研修を並行して実施。ものづくり技術とデジタル技術を高度に融合させ、多様な産業を牽引できるハイブリッド技術者を育てます。\n・宗像高校…大学や企業と連携した探究的な学びのプログラムを開発し、ICT機器と連携できるデジタルホワイトボードを設置。最先端のDX環境で文理の境界を越えた学びを展開し、理数系人材を育成します。\n・博多青松高校…定時制・単位制高校の生徒が同時に受講できる遠隔授業空間、パソコン実習室・個別指導室を整備。通信教育を質的に高度化し、不登校を経験した生徒をはじめ多様な生徒に質の高い学びを提供します。\n■地域活性化\n・東九州新幹線（836万円）…8月7日に国の基本計画路線に係るケーススタディへ東九州新幹線が選定されたことを大きな契機として、8月31日に整備推進期成会を立ち上げました。整備計画路線への格上げに向け、国のケーススタディに参画して輸送需要等を調査するとともに、北九州空港などの地域資源の活用も含め、新幹線の整備が沿線地域に与える効果を県独自に調査します。\n・福岡県プレミアム・ステージ…東京バレエ団と提携した第1弾の「白鳥の湖」に続く取組として、福岡での公演は初となるサン・カルロ劇場のオペラ「アイーダ」を来年7月にアクロス福岡で開催予定です。こどもたちの無料招待や、県民への半額提供による販売も行います。\n・大濠公園能楽堂…女性用トイレが少なく休憩時間に間に合わないという声を受けて増築を進めていますが、和服の方が多いことから、和装でも利用しやすい広さの個室を整備します。来年度に能楽堂の池側へ整備するカフェにも専用トイレを設置し、スロープなどの外構工事も行います。\n・スポーツイベント…飯塚と久留米で、クライミングとブレイキンの2つの大会を開催します。県内の小学生を観戦に招待するとともに、国内外から訪れる多くのお客様に食や観光といった本県の魅力を発信します。\n■追加提案の予定\n8月28日に熊本地震の支援パッケージに伴う予備費使用が閣議決定されたことを踏まえ、九州ふっこう応援割について補正予算の編成作業を行っています。まとまり次第、9月定例会に追加提案したいと考えています。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "職員への不当な要求等に関する匿名アンケートの調査結果",
        summary:
          "条例案の検討にあたり、知事部局の本庁および出先機関の所属長以上の職員243名を対象に匿名アンケートを実施し、233名（回答率95.9%）から回答を得ました。地位または影響力を背景とした不当な要求や威圧的な言動等を受けた・見聞きしたとの回答は119名（51%）。行為者は国や県、市町村の議員によるものが103件と最も多く、行為の内容は「口利きや不当な働きかけ」が75件で最多でした。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/297050.pdf",
        detail:
          "■調査の概要\n条例案の検討にあたり、現場でどのような働きかけがあり、職員がどのような不安や困難を感じているのか、実態の把握に努めました。知事部局の本庁および出先機関の所属長以上の職にある職員243名を対象に匿名アンケートを実施し、うち233名から回答をいただきました。回答率は95.9%です。\n■主な回答結果\n・地位または影響力を背景とした不当な要求や威圧的な言動等を受けた、または見聞きしたことがあるとの回答…119名（51%）\n・発生時期…令和4年度以前が最も多かったものの、令和7年度および令和8年度にも回答あり\n・行為者…国や県、市町村の議員によるものが103件と最も多く、次いで事業者・各種団体等が38件\n・行為の内容…「口利きや不当な働きかけ」75件、「威圧的・侮辱的言動」45件、「過度な対応要求」31件\n■具体的な例\n業務委託契約等において特定の事業者を選定するよう求める働きかけ、補助金の採択に関して便宜を図るよう求める働きかけ、「こちらの指示に従わなければ不利益を受けることになる」などの発言、深夜または休日の連絡や急な呼び出しを求める行為など。\n■結果からうかがわれること\n職務遂行の過程において、地位または影響力を背景とした不当な要求等が継続的に発生しており、その内容も口利きや不当な働きかけにとどまらず、威圧的・侮辱的言動や過度の対応要求など多岐にわたっています。職員が安心して職務を執行できる環境を確保するためには、不当な要求等に対して組織として毅然と対応し、職員を守っていくための制度が必要であると認識しました。\n※アンケート調査結果および条例案の詳細は、会見後に人事課からブリーフィングを行います。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "職員を不当な要求等から守る条例の制定と職員倫理規則の改正",
        summary:
          "都道府県として全国初となる「福岡県職員に対する優位な地位又は影響力を利用した不当な要求等の防止に関する条例」を9月議会に提案します。優位な地位等を利用した不当な要求等を禁止し、事実を確認した場合は任命権者が態様に応じて対応、重大な事案では行為者の氏名と行為の概要を公表します。相談窓口は内部に加え弁護士による外部窓口も設置します。あわせて職員倫理規則を改正し、禁止行為として新たに議員との関係についても定めます。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/297051.pdf",
        detail:
          "■条例の名称と目的\n「福岡県職員に対する優位な地位又は影響力を利用した不当な要求等の防止に関する条例」。職員に対して優位な地位又は影響力を有する者による、優位な地位等を利用した不当な要求又は働きかけ、威圧的言動その他の職場環境を害する行為を防止し、職員が公正に職務を執行できる環境を確立することにより、県民の信頼に応えた公正な行政運営を確保することを目的とします。県が調べた限り、こうした条例は都道府県としては全国初です。\n■条例の概要\n・禁止行為…職員に対して優位な地位又は影響力を有する者は、その優位な地位等を利用した不当な要求などを行ってはならないことを規定します。\n・任命権者の対応…不当な要求等の事実を確認した場合、態様に応じて適切な対応を行います。\n・公表…事案の重大性や社会的影響から必要があると認めるときは、不当な要求等を行った者の氏名やその行為の概要を公表します。\n・相談体制…防止等に関する必要な事項は任命権者が別に要綱等で定めます。相談窓口は内部窓口に加え、弁護士による外部窓口も設置し、職員が相談しやすい体制を整備します。\n■職員倫理規則の改正\n県には、職員の基本的な心構えや倫理行動基準を定めた「福岡県職員倫理条例」があり、これに基づく「福岡県職員倫理規則」で、利害関係者から金品や接待を受けることを禁止するなど遵守事項を定めています。今回この規則を改正し、職員の禁止行為について新たに議員との関係についても定めることとし、議会開会日に合わせて施行できるよう準備を進めています。県政運営の車の両輪である議会と執行部が適切な距離感と緊張感を持ち、真の対等な関係の下でそれぞれの役割と責任を果たしていきます。\n■ねらい\nこの条例で守りたいのは職員個人だけではありません。職員は県民の皆さまのために仕事をする存在です。職員が「県民の皆さま全体の利益にかなうか」を基準として判断し、仕事ができる環境を守ります。職員を守る盾は、同時に県民全体の利益を守る盾になると考えています。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 3,
        title: "県政改革の全体像を示す「改革の地図」を公開します",
        summary:
          "県議会と執行部の関係改革に加え、海外活動やワンヘルスなど幅広い分野で見直しを進めているため、県民から見て全体像や現在地が分かりにくい面があります。そこで、現在判明しているすべての課題を一覧にして取組を整理し、何が進み、まだ何ができていないのか、次に何に取り組むのかを「改革の地図」として県ホームページで示します。近日中に公開予定で、進捗に応じて更新し、改革の現在地を継続的に報告していきます。",
        material_url: null,
        detail:
          "■背景\n県では、県議会と執行部の間の関係改革に加え、海外活動やワンヘルスをはじめ、様々な分野で見直しや改革を進めています。議会との関係では、儀礼的な挨拶、起立、出迎えや見送りなど長年続いてきた慣行の見直しをはじめ、直ちにできることから一つずつ改革を進めています。しかし、取組が広範な分野にわたるため、県民の皆さまから見て、今何が行われ、どこまで改革が進み、これからどのように何に取り組もうとしているのか、その全体像や現在地が分かりにくい面もあると考えました。\n■「改革の地図」\n現在判明しているすべての課題を一覧にして、それに対する取組を整理し、何が進んで、まだ何ができていないのか、次に何に取り組むのかを「改革の地図」として県のホームページで示します。すでに準備が進んでおり、近日中に公開予定です。今後も進捗に応じて更新し、改革の現在地を継続的に報告していきます。\n■知事自身による発信\nあわせて、主な問題については、事業や問題の背景、今後の進め方などを知事自身が直接伝える発信を行います。今週月曜日には、行政改革審議会に諮問したワンヘルスについて、行革審で答えた内容とともに動画を配信しました。\n■考え方\n県政は県民の皆さまのためにあります。県民の皆さまからお預かりした税金も、職員の時間と力も、より県民の皆さまのために使う。だからこそ、これまでの慣例や仕事の進め方の中に見直すべきものがあれば見直し、行政が地位や権限ではなく県民全体の利益を基準に判断できる仕組みをつくります。今回の問題を、県政をよりよいものに変える機会にしなければならないと考えています。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 4,
        title: "副首都推進体制の整備（副首都推進室の設置）",
        summary:
          "本県の副首都指定に向けた取組を一段と加速させるため、実務の司令塔として10月1日付で政策企画部企画総務課内に「副首都推進室」を設置します。7月24日にいわゆる副首都整備法が成立し、国でも内閣官房の地域未来戦略本部に副首都整備等推進室が設置されました。推進室は、国との協議、福岡市・北九州市との構想と推進体制の具体化、県内・九州全体との連携という3つの取組を担い、知事会や広域行政に関する業務も一元的に担当します。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/297052.pdf",
        detail:
          "■設置の趣旨\n本県の副首都指定に向けた取組を一段と加速させるため、その実務の司令塔として、10月1日付で政策企画部企画総務課内に副首都推進室を設置します。7月24日にいわゆる副首都整備法が成立し、国においても内閣官房の地域未来戦略本部に副首都整備等推進室が設置されました。副首都の整備に向けた国の取組が本格的に動き始める中、本県としても構想をさらに具体化し、指定に向けた協議を本格化させる段階に入ります。この機を逃すことなく、国や関係自治体との協議を迅速に進めるための組織改正です。\n■3つの取組\n(1)国との積極的な協議…国の副首都整備等推進室と緊密に連携し、国が今後定める基本方針や指定要件に本県の考えが反映されるよう、本県の強みや、副首都として我が国の強靱化・成長に果たしうる役割を具体的に示しながら協議を進めます。\n(2)福岡市・北九州市との構想と推進体制の具体化…8月7日に県と両政令市の三者で設置した副首都指定の実現に向けた連絡会議を通じ、副首都として担うべき機能と必要な施策を整理します。あわせて三者の役割分担と意思決定の仕組みを詰め、連携協約を軸として、県と両市が一体となって施策を進める実効性のある体制を具体化します。\n(3)県内・九州全体との連携…庁内のプロジェクトチームで具体的な施策をさらに掘り下げるとともに、県内の市町村や経済界とも意見を交わし、その力を結集して県を挙げた推進体制をつくります。さらに九州地方知事会や九州地域戦略会議などを通じて九州各県との連携を強化し、副首都の整備を九州全体の強靱化と持続的な成長につなげます。\n■業務の一元化\n県境を越えた連携を機動的に進めるため、副首都推進室では、副首都推進の取組とあわせて、全国知事会、九州地方知事会、九州地域戦略会議など、知事会および広域行政に関する業務を一元的に担います。\n■めざすもの\n副首都の実現は福岡県だけの発展を目指すものではなく、九州全体の強靱化と持続的な成長を実現し、ひいては我が国全体の危機対応力の向上と経済成長に貢献する取組です。東京一極集中から、多極分散型経済圏が国の成長を支える日本へ。この大きな転換を、九州とともに福岡から力強く牽引していきます。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 5,
        title: "令和8年熊本地震に対する義援金へのお礼とお願い",
        summary:
          "令和8年熊本地震の被災者を支援するため県が募っている義援金に、これまで約1億9,300万円が寄せられています。お預かりしている義援金は、日本赤十字社を通じて熊本県へお届けし、被災者の方々の支援に有効に活用していただきます。義援金は引き続き来年3月末まで募っていますので、被害に遭われた方々へのご支援、ご協力をお願いします。",
        material_url: null,
        detail:
          "■お見舞いとお礼\n令和8年熊本地震では大きな地震被害が発生し、多くの方々が被災されています。お亡くなりになられた方々に謹んで哀悼の意を表しますとともに、負傷された皆さま、被災されたすべての皆さまに心からお見舞いを申し上げます。県では被災者の皆さまを支援するため義援金を募っており、多くの県民の皆さまからお気持ちのこもった義援金をいただいています。温かいご支援に感謝申し上げます。\n■受付状況\nこれまでに約1億9,300万円の義援金が寄せられています。お預かりしている義援金は、日本赤十字社を通じて熊本県へお届けし、被災者の方々の支援に有効に活用していただきます。\n■引き続きのお願い\n義援金については引き続き来年3月末まで募っていますので、被害に遭われた方々へのご支援、ご協力をお願い申し上げます。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "アンケート結果の受け止めと条例への反映",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "まず、発表事項について2点質問させてください。1点目が、条例の制定に関してアンケートを実施した件について、95%以上の回答率にも、非常に職員の関心の高さを感じるんですけども、改めて知事として、このアンケート結果をどのように受け止め、実際にこうした声から、特に問題だと感じた点を教えてください。また、具体的にこの条例の制定に当たって、このアンケート結果がどのように活かされたのかも教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今、おっしゃっていただいたように、回答率が95%を超えるぐらい。これを見ましても、まずは職員が誠実に、我々も条例を制定する上で実態を把握したいということがございましたので、アンケートにお答えいただく時間は1週間程度、そういう短さだったんですが、その中でも誠実に御回答いただいている。かつ、これだけたくさんの方が回答していただいているのは、職員が、自らの色んな業務があると思いますが、その業務の現場において、困難に直面し、あるいは戸惑い、不安を覚え、そういう経験があるということだと思います。このことは、我々としても重く受け止めています。こういうことを踏まえて、我々は、不当な要求から職員を守る。この条例はきちんと制定していかなければいけないというふうになりました。だから、今回の取組は、我々自身も襟を正して、きちっと職員倫理規則や、全体の奉仕者たる公務員として、県職員として、公正な職務をやっていく。同時に、外部からの圧力を受けた場合に、職員が1人で抱え込んだり、あるいは判断を誤ったりするようなことのないように、この条例でしっかりと職員を守る。この2つの取組が、すなわち結局、最後の究極に守るものは県民の皆さまの利益です。我々が公正な業務を執行することによって、県民の皆さまの利益が守られるんだと思っておりまして、究極はいずれの2つの取組ともそこであります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "副首都の複数指定に向けた連携と高島市長の不出馬",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TNC",
            content:
              "もう一点、質問させてください。副首都推進に関連した質問です。31日に、大阪の吉村知事と北海道の鈴木知事が対談しまして、複数指定を目指して共闘するという話もありました。こうした動きが加速する中で、県としてこうした推進室を立ち上げてということと思いますが、高島市長も不出馬を表明された中で、改めて、今後の副首都への取組について、動きについて、北海道などのような共闘の動きであったりとかも検討されているのか、具体的な動きがあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "今、具体的に、北海道とか大阪と共闘とか連携、そういう動きはありません。そういう中ですが、先般、黄川田大臣の御発言の中でも、大阪ありきではなくて、副首都は複数あるべきだという御発言があります。我々も当初からそういう考え方で、多極分散型経済圏を形成することによって、日本の持続的な成長を導く。こういう観点からは、副首都というものについては複数あるべきだ。かつ、リダンダンシーという観点からも、太平洋側と日本海側、いろんな地理要件があります。そういうことを考えたときにも、我々、福岡は日本海側における唯一の大都市でありまして、強みを持っております。こういったことでありますので、我々はこれまでの両政令市とも考え方が変わることはございません。連携をして取り組んでまいりたいと思いますが、高島市長が出ないということで、高島さんともお話ししました。私としても、本当に彼は政治家としても先輩であり、色んな政策も学ばせていただき、また、副首都についても一緒にやっていこうと語り合っていた仲ですので、盟友を失う思いであります。しかし、福岡市との我々の取組は、これも個人と個人の問題ではありません。組織と組織、今回も新しい組織をつくりますが、両政令市と県、組織と組織の間でしっかりとした推進体制をつくって、そして、福岡市は新しい市長が選ばれると思いますが、新しい市長におかれても、この副首都構想の推進については御理解をいただきたいと思いますし、その上で力を合わせて取組を進めていきたいと、ここは変わることはございません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "職員倫理規則の改正の狙いと議員を利害関係者に位置づけること",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "職員倫理規則の改正についてお尋ねします。改めて、今回の改正は、部課長会のパーティー券購入とか質問の作成とか、そういったことを自ら襟を正すということで改正したという理解でいいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そうですね。今回、色々な問題がある。当然、一番の問題が議会、議員と職員、あるいは執行部との関係。原因は、色々長い中で形成された意識の中から生まれてきたものが多いと思いますが、それはこれまでのことでありました。問題は、このような関係を、あるいはこのような状況をこれからも続けていくことが、我々、県にとって、県民の皆さまにとって最大のリスクです。これを断たなければいけない。このためには、まず我々自身が、県職員が襟を正してやっていく。一方は、しっかりやってもらう職員に対して不当な圧力があった場合に、その職員を組織として守っていく、これがなければ職員も安心して仕事ができない。ということは、すなわち県民の皆さまにとって良い仕事ができない。県民の皆さまの利益が侵されることになります。だから、その両面の考えから、まずは倫理規則をということです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "今回の改正によって、議員の方々が規則で利害関係者と位置づけられると思いますが、そうなると、これまでの入札などの事業者と同様に、接待を受けることは禁止されると思います。例えば、これまでに議員から接待を受けたり、物品をもらったり、そういった事例を県は把握しているんでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content:
              "内部統制室です。今、具体的におっしゃられた行為について、我々で実態把握はしておりません。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content:
              "その上で、知事にお伺いします。今、実態は把握してないということでしたけど、これまで、今日のアンケートみたいに、そういった実態があるかどうか、調査されるお考えはないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "これは、利害関係者の中に議員を位置づけることによって、今、おっしゃったような一つの事例であると思います。そういうことは全て禁止になりますので、これまでの事例を調べるまでもなく、これは、当然、あってはならないこと、規則でこれからしっかり我々はやっていく。それと加えて、今回の倫理規則では、いわゆる議会質問の情報をほかの県議会議員や県議会の会派に提供すること、議会質問の原稿を作成すること、こういったことも明確に条文化して掲げてあります。今回、いろいろと問題になったこと、あるいはその背景にあると思われるもの、これを包括的にこの職員倫理規則の中で捉えているということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "条例案について議会に事前説明を行う範囲",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content:
              "条例の関係でよろしいでしょうか。今回、条例案について、議会への事前の説明を最小限にされるということで9月議会を進められるとおっしゃってましたが、いつ、どのようなタイミングで、どなたに説明したか、いただいてもよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "タイミングはあれですが、我々は今回、事前の説明、今まで何が問題かというと、事前説明と言えば普通の言葉ですけど、結局、それを使って、その場を使って根回しをしていた。よろしくお願いしますと、うまくまとめてくださいという、こういうことをやっておった。これは、今後はやらないというか、あってはならない。だから、我々がまず事前説明をしなければならないのは、当然、議会運営という観点から考えたときに、その条例案とか、議案をさばいていかなければいけない、これは議長、副議長、議会運営委員会になります。この方々には、当然、議案等の説明を申し上げることとしています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "当初提案にこだわった理由と議員提案の倫理条例との整合性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content:
              "今回、今日の会見の遅れもありましたけど、議会側から追加提案でというお話もあったかと思いますが、知事が冒頭の提案にこだわられた理由について、御見解をいただいてもよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "こだわったというか、我々としては、今回の条例を、もう県政は進んでるんです。日々、県民の皆さまからのいろんな御相談を受け、現場の職員はいろいろ苦労していただいて、頑張ってもらってる。そこに不当な圧力が加わるようなことがあってはならない。だから、早くこういった条例を、我々の倫理規則を一方で決めるだけではなくて、同時に盾もつくっていかなければ、これは職員は安心して仕事ができない。だから、9月の議会で、我々としては何としても成立をさせたいと思って、提案をいたしました。ただ、一方で議会としても、今、議会御自身も議会改革に鋭意取り組んでおられますので、こういう中で、議会に、正式な名称は僕も分かりませんが、議員の倫理条例を定めようということだった。こういった中で、今後、議員の提案される倫理条例と、我々が今回上程する倫理条例と、ここの間で法制的な整合性を図る必要はあるかと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "それは、もちろんオープンな場でやるべきだということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "当然です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "会見の開始が大幅に遅れたことへの受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "まず、今日、駆け足で御説明いただきまして、御配慮いただきまして、ありがとうございます。知事会見、今日5時までということで、代表者会議が遅れるのはなかなか予測できなかったと思いますし、この後も公務の御都合なので仕方ないと思いますけど、記者会見は、県と記者クラブの共催の場で、県民の方に情報をお伝えする大事な場なので、以後、十分、御配慮いただきたいと思います。また当初、議会の運営委員会終了後にということだったんですが、実際は議運の開始前に時間が設定されて、実際、議運が終わったのが4時20分で、ここも残念に思っています。その上で2点お伺いしたいですけど、まず、今の読売さんの質問の関連ですけど、今日、代表者会議が結果として約4時間遅れたというところで、ここについては、知事の御認識としては何か反省すべきところがあったのか、それとも、こういうことは今後も起こり得ることで、そこは仕方ないというか、ある程度、折り込み済みなのか、そこはまずいかがでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "我々が今回、今日の時間がずれてきたことについて、反省すべきところは、特に考えていません。ただ一つは、皆さまには御説明申し上げたアンケートの結果、これは先ほどの御質問にあったように、我々は事前にこれをいろんな方に、議会の方に今までのように御説明をしているということはしていません。今日、初めて御説明させていただいた。そういったことから、少し説明の時間が必要であった。しかも、議員の皆さまの問題にも関わることでもありましたので、議会からもアンケートの調査についての御質問があった。この点が一つ違うのかなと思っています。あと、条例と条例の間の整合性を図っていく、これをどのように議会審議をさばいていくのか。これは、今、議長はおられませんが、副議長においてもいろいろ検討をされて、その上で、我々も今日の議会に提案させていただくことを代表者会議で決定いただいた。その間に、結構時間がかかった。それと冒頭おっしゃられましたことについては、今日は申し訳ないですけど、私はさっき申し上げたように、記者会見、あるいはぶら下がり対応等も誠実にやらせていただいていると思います。大体、記者会見は1時間半ぐらい、皆さまと、こちらの説明も長くて恐縮ですけど、やらせていただいてます。今日は特殊な状況で、誠に申し訳ないです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "アンケートで挙がった過去の事案を検証するのか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "2点目、アンケートについて、例えば特定の事業者を選定するように求める働きかけがあったなどの回答がありました。知事が先ほどおっしゃったように、今後が大事というのはそのとおりかと思いますけど、一方で過去の検証をして原因を究明しないと、今後の再発防止というか、今後、また同じことが繰り返されるのではないかという懸念があるかなと思います。今回のアンケート結果について、例えば、こういった不当な要求に実際に応じたのかどうかとか、応じたのだとしたら、それは県民にとってどのような不都合、不利益があったのかどうかを、何らかの方法で今後調べるようなお考えはあるのかないのか、そこを理由とともに教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "このアンケートは匿名で実施し、また、それぞれの設問を立ててやっていますので、設問間が連続してるものでもないわけです。それもあります。改めて、これを調査するということになると、一種の告発者捜しであったり、犯人捜しであったりにもつながりかねないことになりますので、そこは我々として、改めて回答内容について、回答された方々に突き詰めていくということは考えていません。ただ、この条例において、我々は今後、内部の相談窓口、あるいは弁護士による外部の相談窓口を設けますので、過去に受けた不当な要求等に関する相談も受け付けます。具体的にそのようなことがあって、相談をしたいことがあれば、過去の問題であっても相談窓口で対応し、その中において、第三者の調査委員会等も、これはどういう形でやるかは具体的に考えますが、第三者の目を入れる必要がある。この中で真相の究明、そして、それが重大事案で、社会的な影響があるもの。それがあるとすれば、相手の氏名の公表、行為の内容についても公表しようということをしていきたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content:
              "過去についても相談窓口で受け付けて、場合によっては第三者委員会などで調べること、選択肢としては否定しないということですね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "そうですね。第三者委員会になるのか、そこはまだ、今、はっきりは申し上げられません。ただ、第三者の外部の方の目を入れていくことは必要だと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "政令2市との連携協約と共同要望の進捗",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content:
              "副首都関連でお伺いします。8月に開催された政令2市との連絡会議で、国が示す連携協約の内容について、要望を近くまとめるというお話がありました。進捗や今後のスケジュールに変更などがあれば、お伺いできますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "7日の連絡会議では、3つの方針を確認しました。1つは、県と両政令市が現在の自治体の枠組みを維持して、それぞれの権限と機能を生かす連携協約を基本として、副首都の指定を目指そうということ。2つ目は、県と両政令市の3人の首長、知事、市長による要望書を作成して、3者で連携して国に要望を展開していこうということ。3つ目は、担当大臣が決まるということになっていますので、この担当大臣の方が決まったら、速やかに要望活動を行えるように要望内容の調整、関係省庁への事前説明などの具体的な準備を進めるということを決めました。現在は、共同要望の内容とか、あるいは副首都として福岡県が担うべき機能や施策、3者それぞれの役割分担や意思決定の仕組みについて、担当部署間で実務的な検討協議を進めているところであります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "九州ふっこう応援割の規模感",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content:
              "あと1点、補正予算のことでお伺いしたいですけど、九州ふっこう応援割について、追加提案されるというお考えを示されました。規模感などができているのか、お伺いしたいです。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content:
              "今の補正予算の編成作業中ですので、また分かりましたら、御説明させていただきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "不当な要求かどうかを誰がどう判断するのか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content:
              "条例案の関連でお伺いしたいですけど、不当な要求だったり、重大事案は相手の氏名や行為の概要を公表するということですけど、正当な要求と不当な要求の微妙な境目もあると思います。これはどなたがどういうプロセスで判断をするのか教えてください。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content:
              "内部統制室です。まず、職員側はそういうことを受けたとか見聞きした場合には、相談窓口が内部、外部にございます。そこへ相談いただきます。その中で、実際にそういった行為が不当だったのか、正当だったのか、そういったところはしっかり事実関係を調査していく。事実関係の調査に当たっては、我々、内部窓口だけではなく、外部の弁護士の窓口もしっかり活用しながら、客観的にそういったところを調査していただいて、その上で、これは不当に当たる、当たらないというところを行うような仕組みにしたいと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content:
              "第三者の弁護士の目が入って、不当かどうか、重大事案かどうか、基本は弁護士が最終的には判断されるんですか。その弁護士の意見を聞いて。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content:
              "最終的な判断は任命権者になりますけど、その前段といたしまして、調査はしっかり第三者という弁護士にしていただきますので、おのずとそこの調査結果から、ジャッジしやすいような仕組みにしたいと思っています。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "御質問があるように、不当かどうか、そういうことで非常に微妙なところが出てきますよね。今回のアンケート結果もそうかも分かりません。今回は、とにかく職員が感じられたことということで、見方によっては、主観的なことじゃないかと言われる方もいらっしゃるかもしれません。ただ、これは、そういう行為を受けた方がどう感じたかということが、まず最初にある。そこから入り口として、今、御回答したように、ちゃんと調査をしていって、これを判定していくことが必要になるかと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "相談窓口の体制と任命権者",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content:
              "内部窓口が人事課で、外部窓口はそのまま弁護士に相談ができるということですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content: "はい。現在、そのように考えて進めています。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "任命権者は、基本的には知事という理解でいいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "任命権者は、まず僕であったり。",
          },
          {
            speaker: "secretariat",
            speaker_name: "内部統制室",
            content:
              "そうです。あと、教育委員会でありましたり、そういったところ。各任命権者ということで、知事部局であれば知事になります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "氏名公表を条例に盛り込んだ判断とアンケートの位置づけ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content:
              "条例の関係で1点確認させてください。条例の具体的な内容として、今の氏名や行為内容を公表することが加わったと思いますけど、これはこのアンケートを受けて、ここまでの措置が必要だと判断されたということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content:
              "職員をしっかりと守っていくこと、それが公益につながる。こういった中で、そういうことがあったときにどうすればいいのか、刑罰というわけにいかない。我々として、そういうことをやると社会に対して明らかにしますよということは、必要だと思っておりました。ただ、今回のアンケートは、条例を出すにしても、その立法事実があるのかということは聞かれます。これについて、アンケートという形ですけど、さっきもお話がありました、あくまで主観的な受け止めかもしれないけど、職員がそういうことを感じたことがあるのかを調べて、それを背景として、この条例を提案することを最終決定したということです。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-10-20",
    title: "令和8年10月 知事定例記者会見",
    held_at: "2026-10-20",
    youtube_url: "https://www.youtube.com/watch?v=Nk1sUlXGUuw",
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "第34回福岡県文化賞受賞者を決定しました",
        summary:
          "第34回（令和8年度）福岡県文化賞の受賞者を、創造部門にミュージシャンの財津和夫さん、社会部門に世界初のプロレスNPO法人である九州プロレス、奨励部門に俳優の井上芳雄さんの2名1団体に決定しました。市町村や文化関係団体、報道機関から推薦のあった28の個人・団体の中から、外部有識者による選考委員会の選考を経て決定したものです。贈呈式と記念イベントは12月17日にアクロス福岡イベントホールで開催予定です。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/300538.pdf",
        detail:
          "■福岡県文化賞とは\n県民の幅広い文化活動を促進し、本県の文化の向上発展を図るため、平成5年度から毎年、文化振興に顕著な功績のあった個人・団体に贈っています。今回は市町村や文化関係団体、報道機関から28の個人・団体の推薦があり、外部有識者による福岡県文化賞選考委員会の選考を経て決定しました。\n■創造部門：財津和夫さん（ミュージシャン）\n個性的・創造的な文化活動で優れた業績を残した方に贈る部門です。福岡市出身で、昭和47年にチューリップのリーダーとしてデビューし、翌年の「心の旅」や「サボテンの花」など数々の名曲を生み出しました。50年以上にわたって活躍する福岡のポピュラー音楽界の象徴的な存在で、近年は故郷福岡で定期的に作詞講座を開くなど、本県の音楽文化の向上に貢献しています。\n■社会部門：九州プロレス\n地域の特性を活かした活動を通じて地域社会づくりに功績のあった個人・団体に贈る部門です。平成20年に設立された世界初のプロレスNPO法人で、合言葉は「九州ば元気にするバイ！」。こどもも安心して見られる流血のない家族向けの試合や、九州各地の自治体と組んだ無料の試合で地域ににぎわいをもたらしているほか、不登校に悩む生徒へのプロレスの授業、2,000を超える高齢者・障害者施設への慰問など、プロレスを通じた地域振興や社会貢献活動を続けています。\n■奨励部門：井上芳雄さん（俳優）\n個性的・創造的な創作活動を行い、将来の活躍が期待される個人・団体に贈る部門です。福岡市出身で、卓越した歌唱力と表現力から「ミュージカル界のプリンス」と称され、日本のミュージカルを牽引する存在です。昨年から九州国立博物館の応援大使も務め、九州・福岡の文化の魅力発信にも貢献しています。\n■贈呈式\n12月まで開催中の福岡県芸術文化祭2026の中で、12月17日にアクロス福岡イベントホールで贈呈式と記念イベントを行う予定です。受賞者ご本人の出席を調整中で、詳細は後日お知らせします。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title:
          "女性起業家の安心と未来を守るためのオープンセッションを初開催します",
        summary:
          "女性が安心して起業できる福岡県を目指し、全国で初めて女性起業家へのハラスメントや詐欺の実態調査を行い、185名から回答を得ました。約6割がハラスメント、約4割が詐欺まがいの被害を経験しており、ハラスメント被害では約5割、詐欺まがいの被害では約4割が誰にも相談できていませんでした。これを受け、起業家・取引先企業・支援者が一堂に会するオープンセッションを10月29日に天神ワンビルのVenture Café Fukuokaで初めて開催します。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/300539.pdf",
        detail:
          "■実態調査の概要\n起業を目指す女性、すでに起業している女性起業家、経営者として活躍する女性を対象に、全国で初めて女性起業家へのハラスメントや詐欺の実態調査を実施し、185名から回答を得ました。\n■ハラスメント\n約6割が被害を経験していました。内容は、容姿・年齢・性別に関する不快な発言や、威圧的な口調での叱責・人格の否定などパワハラに該当するものが上位です。加害者は取引先が最も多く、起業家や支援者といった身近な人からの被害も多く見られました。被害を受けた方の約5割が誰にも相談していませんでした。\n■詐欺まがいの被害\n約4割が被害を経験していました。内容は、「必ず成果が出る」など不確実な成果を強調した強い勧誘や、人間関係に基づく断りづらい契約・勧誘が上位です。SNSを通じた友人・知人からの紹介や取引先によるものが多く、約4割が誰にも相談できていませんでした。\n■見えてきた課題\n(1)身近に潜むハラスメントや詐欺の発生防止、(2)被害を受けた後のサポート体制の拡充、の2点です。これらは女性起業家一人ひとりの努力だけでは解決できず、起業家・取引先企業・支援者がそれぞれの立場で対策を講じ、連携して取り組む必要があります。\n■オープンセッション\n10月29日（木）、天神ワンビル6階のVenture Café Fukuoka「Thursday Gathering」で開催します。調査結果を報告するとともに、女性起業家・取引先企業・支援者がそれぞれの実体験を踏まえて話し合い、これからの実践につなげます。\n■今後の取組\nこのセッションを皮切りに、身近に潜む事例の取りまとめと周知、トラブルが起きたときに女性が気軽に相談できる環境づくりなど、具体的な取組につなげ、女性が安心して起業に挑戦できる福岡県を目指します。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "インフルエンザ感染対策の呼びかけ",
        summary:
          "10月15日、県内にインフルエンザ注意報を発表しました。昨年より4週間早く、過去10年間では令和5年に次いで2番目に早い発表で、今後の感染拡大が懸念されます。帰宅時の手洗い、咳エチケット、こまめな換気などで体調管理に努め、医療機関を受診するときや高齢者施設を訪問するときは必ずマスクを着用してください。ワクチンには重症化を防ぐ効果が期待できるため、特に高齢者や基礎疾患のある方は接種を検討してください。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/300540.pdf",
        detail:
          "■注意報の発表\n10月15日、福岡県内にインフルエンザ注意報を発表しました。昨年より4週間早く、過去10年間では令和5年に次いで2番目に早い状況で、今後の感染拡大が懸念されています。\n■日ごろの感染対策\n・外から帰ってきたときの手洗い\n・咳エチケット（口を押さえる、症状がひどいときはマスクをする）\n・こまめな換気\nなどを心がけ、体調管理に万全を期してください。\n■マスクの着用\n咳やくしゃみが出て診療所・クリニックなどの医療機関を受診するとき、ご親族が入所している高齢者施設を訪問するときは、必ずマスクを着用してください。\n■ワクチン接種\nインフルエンザにかかったときの重症化を防ぐ効果が期待できます。特に高齢者や基礎疾患のある方は、接種を検討してください。\n■これからの季節\n文化・スポーツのシーズンを迎え、イベントなどで人が集まる機会が増えます。行事を安心して楽しみ、大人もこどもも感染が広がらないよう、ご理解とご協力をお願いします。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 3,
        title: "女性起業家調査の受け止めとオープンセッションの参加対象",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "FBS",
            content: "女性起業家の方へのアンケート結果、先ほど発表がありましたけども、とてもハラスメントを受けた割合の方が多いと感じました。その割合の多さに対する知事の受け止めを1つお願いしたいのと、あと、今回、参加者ですけど、どのような方に参加を求めるのか、どのような方に、起業を考えている人なのか、実際に起業している人なのか、男性であっても、どのような方に参加してほしくて開くものなのかという点をお願いいたします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "先ほどの発表の際も申し上げましたけど、起業家という、いろんな形態ありますよね。先端技術を使ったスタートアップの方もいらっしゃれば、伝統技能の方もいらっしゃる。いろんな方と私もお話しします。そういう中で、結構あるということはお聞きしてました。資金の問題もある、いろんな御相談をするわけです。そうしたときに、ちょっと聞きづらいようなお話をされる、女性だからと少し差別的なことも言われたりする。そういうことで悲しい思い、つらい思いをされてるなというのはお聞きしておりました。こういうことはあっちゃならんわけであります。男性も女性もチャレンジをしていくことは、これは本当に平等にやっていく。そして、我々はそれを大いに応援をしていきたい。ところが、その影に隠れて、こういうハラスメントとか、ましてや、だます、詐欺、こんなことが横行してはいかんわけであります。人の弱みにつけ込んだり、あるいは人の夢を奪ってしまうような行為を断じて許されない。このためには、我々が、行政が声かけをするだけでは防げません。どのような方にというと、あらゆる方ですね。もちろん、起業したいと思っていらっしゃる方でも、先輩たちの話を、我々もいろんなカフェとかやってます、起業家の皆さん同士の交流ができる。そういうとこでも、そんな話も聞く。そうすると、ちょっと怖いなと思っている方もいらっしゃるでしょう。そういう方々も大いに来ていただいて、また、企業の方や支援をしていただく方、金融機関の方、そういう皆さんも来ていただいて、本当のつらい思いをした人の声も聞いてほしいし、そして、我々がどういう行動を取るべきなのかというのを改めて認識をしていただきたいと思います。福岡が、もちろん男性もですけど、女性にとって大いにチャレンジできる、そんな場につくっていきたいと思っております。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "財津和夫さんの曲で知事の思い出の曲",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "文化賞の件で1点、財津さんのお話もありましたけど、知事の思い出の曲などがあれば、お伺いしていいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "財津さんについて、「心の旅」ですかね。ちょうど私の学生時代にも重なる時代の曲でありまして、様々な思い出と共に。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "具体的には。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "いやいや、そこは。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "九州プロレス受賞の理由と知事のプロレスへの思い",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content: "文化賞に関して、九州プロレスさんについてなんですが長年、活動をされてますけど、今回このタイミングで受賞となった理由とか、知事御自身はプロレスを好きであるか、その辺りを。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "プロレスは、僕たちの小さい頃は、何と言っても力道山さんが金髪のブラッシーと戦って、本当に子供心に、今でも思いますし、大変な人気でした。テレビのその時間になると、我々、近所の子供たちと1つのテレビにかじりついて見とったという記憶があります。プロレスはそれぐらい、私たちの世代もそうですし、今もたくさんのファンがいらっしゃると思います。性別を問わずですね。そうやって大衆の中に生きてきた、そういう娯楽であると思います。九州プロレスさんは、皆さんに親しみやすいプロレスを通じて、様々な社会貢献活動をしていただいている。それも、さっき申し上げたように、長い時間をかけて、たくさんの施設を慰問、訪問をして、そして、こどもたちの相談に乗ってあげて、いろいろなことを熱心にしていただいてる。こういった実績を捉えて、今回、文化賞を受けていただきたいということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "女性起業家をハラスメント・詐欺から守る取組",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content: "また、女性起業家のイベントの件でもお伺いします。ハラスメントに関しては、起業家を守るような法律とか規定がないと、課題として言われているようですけど。知事として、そういった課題に対する取組であるとか、起業家を守るための何か規定の必要性であるとか、その辺り、思いがありましたら、教えていただいてよろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "ハラスメントという問題、あるいは詐欺。これは、被害者といいますか、受ける相手が起業家であろうと何であろうと、これは許されるものではないわけであります。しかし、どうしても自分が今から事業やっていきたい、そういう中で、ちょっと助けてほしいこともありますし、取引先を開きたいということ、あるいは資金の手当てをしたい、いろんなことがある。そういうところにつけ込んで、ハラスメントやら、あるいは詐欺まがいのことをやる。これは、絶対に許されないと思っております。だけど、それを、なかなか人に相談をしたりということがしづらいのが、ああいう結果でも出ていますので。ぜひ我々としては、この相談窓口をこれから検討していきたいなと思っています。それから、いろんな事例を世の中に、明らかにしていく必要がある。もちろん、個人情報は出せませんけど、こういうことあってんだよ、そういうことをやっちゃいけないんだ。悪意なくやっている場合もあるかも分かりませんが、そういうことがどれだけ人を傷つけるのかも知ってもらわなければいけない。だから、今回もいろんなセッションとか、アンケート結果もそう。こういうものをまとめて、そういう事例を明らかにし、また、そういうことがあったときに、どこに相談すればいいのかということも明確にしていきたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "電子投票条例の検討状況と12月議会への提案",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "FBS",
            content: "今朝の一部報道で、電子投票の条例についての検討というお話がありました。来年の春の県議選を想定という報道だったんですけど、実際、そのような条例の検討の動きがあるのは事実なのか。事実であれば、今どのような状況なのか、教えていただけないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "結論から申しますと、電子投票の条例の制定に向けての検討は進めています。県内、八女市、志免町、新宮町、久山町、粕屋町、そして筑前町。この6つの自治体が、電子投票条例を制定していらっしゃいます。この6つの各団体から、来年の4月に行われます県議会議員選挙、ここで電子投票を導入したい。ただ、県のレベルの選挙をやるときに、県の条例がないとできないんです。そういったことで、この条例を制定してもらいたいという要望をいただいています。これは、知事宛にいただいています。こういうことで、我々も、県選管としても、当然、これは県の選挙管理委員会所管ですので、検討して。この電子投票のいいところといいますと、投票用紙を、紙でしないので、開票所に行ったことあるかなと思いますけど、大変ですよね。まず数えて、積んで、チェックして。まず、数えなくていいわけです。これ、大変な事務作業が軽減されます。それと、人間が、例えば服部誠太郎と書いても、誠という字を1字書いても、これは服部に入れたものかどうか分からんとか、いろいろありますよね。疑問票とか無効票、こういったものも生じなくなります。それから、当然、数えなくていいということは、開票が迅速化する、結果が早く出る。こういった選挙事務の面で、非常に効果があると思っています。それから、お体の事情とかで自分で書けない方もいらっしゃいます。こういう方も投票が簡単にできるようになる。そして、投票機会の拡大にもつながると思っています。こういうことで、選挙管理委員会としても、導入を推進すべきであるという御意見もいただいています。では、何で、これまで電子投票が入ってこなかったのというと、機械の進歩も最近あるんですけど、以前は機械のトラブルが結構あって、選挙が無効になったという事案がありました。それで、非常に慎重であるということ。それが、令和2年に、総務省で、汎用型の機械の活用を念頭に技術要件を見直したというのがありまして、それで近年、この電子投票が増えているわけであります。本県を見ますと、2か月前、8月に、初めて粕屋町の町長選挙でこの電子投票が実施されました。しかし、特に特段のトラブルはなかったという報告を受けています。そして、投票された方からは、操作が簡単、次からも電子投票がよかばい、こういう賛成の意見が多かったとお聞きしています。それから、よその県でも、香川の知事選挙、大阪の四條畷とか宮崎の新富町、こういった選挙でも導入されたけど、大きなトラブルはなかったとお伺いしています。そういうことで、今、我々検討を進めています。ただ、1つは、この県レベルの選挙に電子投票を導入するには、市町村において電子投票条例を制定していることが必要でありまして、その市町村を県の条例で、電子投票を実施する投票区として定めることが必要であります。そういったことでございますので、条例の制定に向けては、希望する市町村が電子投票を実施できるよう、検討を進めていきたいと思っています。多分、お聞きになりたいのが、いつの議会にということになると思いますが、極力、12月議会の提案を目指して、今、作業中です。というのが、12月に上げないと、来年の統一地方選とか県議選に間に合わない。ただ、12月に我々が条例を上げたら、今の6つ以外にもどんどんできるのかというと、これはなかなか難しい面があるとは聞いてます。委託業者の方に、いろんな準備もしていただかないといけない。時間的な問題もあるということで、その辺は、難しいかも分かりませんが、少なくとも12月に我々の議会に提案し、可決いただければ、この6つの市町においては県議選において、電子投票は実施できると考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "根回しなしで臨んだ9月議会の振り返りと検証",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "FBS",
            content: "もう一点の質問ですが、9月定例会が閉会いたしました。根回しなしの対応をされたわけですけど、現時点でそれを振り返っての評価と、検証をされていくというお考えも示されていましたので、そこもどう検証していくのか、その辺りをお願いいたします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まず、この9月県議会、決算特別委員会もありまして、1か月以上にわたる会期、非常に長い会期でございました。また、長時間にわたる御審議もございました。慎重かつ熱心に御審議いただいた県議会の皆様方、最後まで職務に当たってくれた職員の皆さんに、心からの敬意と感謝を申し上げたいと思います。また、その状況を正確に報道いただいた報道機関の皆さんに対しても敬意を表します。この9月議会は、もう40年間という長期にわたって根づいてきたといいますか、そういう意識の下で、議会への過度な配慮がございました。こういったものや、そこから生まれるわけですが、根回し、すり合わせ、こういったものを改めて、そして、県執行部と県議会のあるべき姿に戻す、その第一歩であったと思います。代表質問や一般質問、あるいは各常任委員会、さらには決算特別委員会。こういった場面において、私も職員も真摯に対応をしてきたつもりであります。また、誠実に答弁をさせていただきました。本当に私にとっても、職員の皆さんもちろんですが、初めてのやり方ということもあって、少し時間が手間取ったり、あるいはスムーズにいかない、そういう場面もあったかと思います。ただ、一生懸命務めさせていただきました。そういった中で、つまり40年行われてきた慣行・慣例から脱却する初めての議会であったということですが、議員の皆さんもそうですし、職員もそうですけど、非常に疑心暗鬼の中で、少しやったところもあったと思うんです。どこまで許される、どこまでが根回しとか、すり合わせとかにみなされるのか、そういうつもりはなくても誤解されるんではないか。あるいは職員も、どこまでその情報提供といいますか、資料等の提供をしていいんだろうかとか、それが個別の場面、場面において、職員も戸惑ったというか迷った、悩んだところだったと思います。議員と職員が接触したり、情報提供すること自体が全て悪いわけではありません。ここは御理解いただけると思います。県政をしっかり進めていく、県議会の議論のためにも、きちんとした制度の御説明あるいはデータの提供、また議論を闘わす。別に、委員会の場だけではなくて、事前の場においても意見交換をする、この姿は正しいものだと思います。だから、これはしっかりと対等な関係の下で行われなければいけないと思います。ただ、今回、どうしてもお互いに、萎縮しとるとまで言ったら言い過ぎかも分かりませんが、様子見みたいなところもあったということでした。議会のより円滑な議会審議、職員の負担軽減もしっかり考えていかなければいけない。これは、議会の皆さんにもお話をして、お互いのこれからのスケジュールとか進め方、こういったものも検討し直すところもあると思います。今議会の状況を、昨日も部長会議を行いまして、どういうことがあったのかを具体的に挙げてもらいたいと、ばくっとではなくて。それを、1つずつ我々も整理して、それを解消していくにはどうしたらいいのか、早急に検証をしていきたい。12月議会までに見直すべきもの、あるいは見直せるものは見直していきたいと思います。そういう考えでいきます。ただ、はっきり申し上げますけど、根回しとかすり合わせとか、こういったことを復活させることは全くございません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "質問通告や質問差し替えのルール化",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今の質問に関連ですけど、今回、定例会の中では、一部の会派から質問が通告される、質問内容が伝わるのが、執行部が思ってたよりも遅かったりとか、もしくは1回質問を答弁返しした後に質問の差替えがあったりとか、そういうことも見受けられました。今回の9月定例会の中で、知事自身が課題として感じたこと、具体的に。例えば、こういうことを改善したら、もっといい議論ができるんではないかというところがあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "例えば国会ですと、私も実務研修に行って国会対応もしましたが、その辺のルールって明確なんですよね。質問通告をしてあれしたら、その後は内容を変更できない。ここは、政府側と国会側とでルールが厳格に守られてる。ただ、今現在、大体、いつまでに質問通告を出してもらって、我々としても、質疑応答のいつぐらい前までに答弁骨子を返すとか、そこぐらいは決まってるんですけど、その後、質問を変えてもいいのかどうなのか、その辺は、明確なルール化はされていないのが実情です。議員さんもいろんなやり取り、答弁骨子を見て、気づかれることもあって、御質問を変えたいと思われることも、それはあると思います。ただ、それはあまり過剰になると、もう一からやり直し、しかもその段階から質疑応答までの時間が極めて短いと、実際の質疑までとなると、徹夜の作業になってきたりとなりますので、そういった点も、今回、どういう場面でどういうことがあったのか、具体的に挙げて、議会とも御相談をしていきたいと思います。議員の質問権を奪ってはいかんと思います。ただ、職員の負担軽減もあるし、また、本当にお互いに円滑な議会審議をやっていく上で、一定のルールは必要じゃないかと思ってます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "議員による職員へのゴルフ代・飲食代負担の事実確認",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "それと、定例会前に本紙のほうで、例えば常任委員会の後の職員と議員の懇親会で、食事会で議員が職員の食事代をおごった、2次会代をおごったりとか、あと県の農林水産部、建築都市部、県土整備部、関係する常任委員会の議員の方からゴルフ代などをおごってもらったりとか、過剰に出してもらったりとか、そういうことがあると指摘しました。知事のほうで、幹部にヒアリングしていただくお話もあったと思うんですけど、その結果など、もしあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "実態において、具体的にいろいろな形態はあります。全て出ない場合もあるし、実態においては、いろいろな形態があったと聞いてますが。しかし、今おっしゃったようなことがあったのは事実と認識しています。これは、全てこれからお断りするということ、あるいは行わないことで徹底をしたということです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "ゴルフとか2次会代とか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "もちろん。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "そういうことがあったというのは事実。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "はい。個人的な交流等を別に禁じるものではないけど、それも職員倫理規則で今回、明確に定めました。金品を受け取る、ゴルフ代を払ってもらう、それは当然、それに該当します。これは処分の対象になる、職員が。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "ゴルフ代とかも、結構、宿泊ゴルフ代とかおごってもらったりしてる部とかも結構あったり、金額も結構大きいと思うんです。そういうところは、もともとその職員が過剰に社会通念上、必要以上におごられてはいけないというか、もともとあったと思うんですけど、そういう話には抵触しないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "それをもって、何をしてくれという請託があったというお話は聞いてません。それと、職員の側も一定の費用負担をしていたものもありました。そういったことで、今までの長い議員さんとの関係の中で、断りづらい状況の下で行われてきたことも事実だと思ってます。それは、今回、我々のほうで職員それぞれ、私や職員自身が襟を正す、そのためには明確なルールを決める必要があるということで、職員倫理規則に明記したわけであります。そこを徹底していきたいというふうに思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "大任町のIR誘致構想への所見と県の対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "あともう一点、大任町の方でIRの話が出てきてます。IRを申請するには、県が申請するような立場になると思うんです。長崎でなかなか実現しなかったので、なかなかハードルの高いような気が私はしているのですが、知事のIRに関しての所見と、県としての対応、今後、どういうふうに考えていくかを教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "IRについては、皆さん御存じのとおり、国において、法律に基づいて、整備を推進されています。ですから、IRを否定するわけにはいかない。また、そのつもりもありません。今回、そういった中で、大任町におかれては、若者の流出、人口減少、地域の疲弊、こういう課題に悩まれる中で、その地域の振興策として、IRの誘致を検討されていると受け止めています。そういう受け止めをしていますが、しかしながら、IR事業が成功すれば、確かに経済あるいは雇用の面において効果をもたらすと考えられます。しかし一方で、その副作用についても、十分に注意する必要があると思っております。昨日、報道されておりますが、ギャンブル依存症の当事者の会の方からも、反対の御表明があったということです。まさにギャンブル等の依存症を見ても、日本には530万人以上いらっしゃる。福岡県でも約5万8,000人いらっしゃるというデータ、調査もあります。あるいは治安は大丈夫なのかという御不安もある。さらに、また地域の生活環境や子供たちへの影響も懸念される。こういった社会的な影響、懸念についても、十分配慮する必要があると思います。こういう影響は、立地される大任町だけではなくて、周辺の市町村、さらには福岡県全体、さらには近隣の県にも及ぶ可能性がある。だから、長崎県がIRを誘致するという動きをされたときに、我々、九州地方知事会としても、長崎から協力の申出をいただき、我々としても協力しようとしたわけです。九州全体にも影響が生じる案件だろうと思います。もう一つは、国のIRの整備方針の中の意義とか目的、目標があるわけですけど、ここに書かれているのが、IRの地が最終到達点といいますか、目的地としての捉え方ではちょっとないという形。つまり、インバウンドの皆様に、IRであれ、カジノであれ、あるいはいろんな国際会議であれ、そういうことでその地を訪れていただき、そこを出発点として、国内各地を周遊してもらう、そういうものを意義として掲げています。こういった点も考え合わせて、立地条件もしっかり見ていく必要があると思います。いずれにいたしましても、今日、担当部が、大任町からIR誘致の構想について直接、御説明をいただくことになっています。我々としては、今、申し上げましたようなプラス、マイナスの両面から、極めて慎重に検討する必要があると考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "これまでは、大任町から説明はなかったという理解でいいですか、県に対して。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "具体的な御説明はいただいていません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "9月議会での職員の負担と軽減策",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "9月議会の話に戻るんですけど、知事から職員の負担軽減も考えなければという御発言がありました。先ほど、徹夜の作業になったりするというお話もありました。実際、9月議会は、これまでの議会と比べて、職員の負担が増えたというような声も聞くんですけど、実際のところどうだったのか、知事の御認識をお伺いできればと。あと、職員負担軽減、具体的な対応については、例えば質問・通告を早めてもらったりも考えられるかと思うんですけど、何か現時点で、どういう対応が考えられるかをお教えください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "働き方改革という観点から、これまでも議会とも協議をして、一番大きな改革をしていただいたのは、代表質問から一般質問の間に1日調整日を設ける、こういうことをやりました。一般質問って、大体1日10人ぐらい、30人ぐらいの方が立たれます。それぞれ問題意識があって、角度も違って。また、場合によっては、課題、問題点も集中する場合もあって。そうすると、担当するところもものすごい分量がある。そういうことも考え合わせて、代表質問と一般質問の間に調整日を設けていただいた。これで、随分、時間外の縮減にもつながっていました。これは議会にも、そういう御理解いただいたのは感謝をしたいと思ってます。ただ、今回の議会、1つは会派が1つ増えました。民主県政クラブ県議団が2つに分かれられて。そうすると代表質問は交渉会派が1つ増えたことで、5人以上ですから。代表質問の会派が1つ増えたんです。今まで4つ、1日2つですから、2日間で代表質問が終わってたのが、もう一つあって。それで、議事日程が決まった後のことでしたから、今、申し上げた調整日に充ててた日に代表質問を行うことになりました。これが、まず1つは一般質問に向けて、非常にタイトな作業をせざるを得なかったということですね。それと、質問が、今回の一連の問題に関係する部局等に集中をしたというものもありまして、部局間でもかなり作業工程が大きく違っていたということで。先ほど少しお話ありましたが、質問の差し替え等々があって、こちらも答弁の作成を急遽しなければいけないこともありました。様々なことがありました。これも、今までのような根回し、すり合わせを行って、シナリオが出来上がった議会というやり方ではないことの、一つの証左でもあります。ですから、もちろん職員の負担軽減という観点から、我々も、さっき申し上げたように、今から具体的な、どういうことがあって、どういうことを見直すべきか検証します。そして、議会とも必要なものは協議しますが、今回のやり方が、そういったことからだけではなくて、議会って、ある意味ぶつかり合いの場なんだということは示せたのかなと思っています。議会はセレモニーの場ではないということですね、と思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "百条委員会の予算と議会事務局長の発言",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "最終日には百条委員会議案が可決されまして、今後、議会側から知事側に予算要求があるかと思います。議案では、経費は500万円以内とされていますが、この予算要求を認めるかどうかの方針をお聞かせください。また、設置議案が提出されたときに、議会事務局長が予算の裏づけがないことを問題視したことが話題となりまして、SNS上では批判の声も上がっています。議会事務局長は、知事部局併任でもあるわけですが、この局長の発言に対する知事の受けとめをお聞かせください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "議会事務局長としては、事務的に考えると、こういう設置議案、調査活動をやるのについて必要な予算の裏づけが必要だということを言ったんだろうと思うんですが。いずれにしても、議会が調査権を行使する、その議会活動をしっかりやっていく。この上で必要な経費、予算は、知事としてもしっかりと確保する必要があると思っています。この予算をもって議会活動を制約する、これはあってはならないと思います。今までも我々、いろいろと問題が指摘はされていますが、海外活動にしてもそうですけど、議会としてのいろいろな調査、我々を監視・チェックするための調査であったり、あるいは自ら政策提案をするための調査であったり、そういう活動に必要な経費は、我々、ちゃんと保証していかなければいけない。そうしないとお金で縛っちゃう、それはあってはならん。ただ、それが適正に執行されていたのか、妥当性があるのか、これとはまた別の問題です。これは、しっかり第三者委員会で見ていくと。今回の百条委員会に必要な経費が、なぜ500万円なのか、私も積算を聞いてませんけど、例えば500万円必要であるという話がくれば、それは予備費、あるいは既定経費の流用等の予算上の手続を経て、ちゃんと執行できるようにしてまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "不当要求防止条例と政治倫理条例の協議の透明性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "また、9月議会では、職員の不当要求を防止して県民の利益を守る条例など3つの条例も可決されました。政治倫理条例との整合性の協議がされたわけですけど、知事は9月2日の会見で「協議についてオープンな場でやるべきだということですか」という質問に対して、「当然です」とお答えになっています。ですが、実際非公開の条例検討会議の場で協議が行われて、その後、大幅な修正が入りました。また、修正前の条文案が報道陣に公開されたわけではありません。条例の趣旨が損なわれていないことは十分理解しているのですが、県民への透明性であったり説明責任という観点からは、ここも課題なのではないかなと思うんですが、いかがお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "議会の政治倫理条例の検討会が、どういう形でやったほうが自由闊達な意見を闘わせられるかという御判断の下で、座長の判断として、オープン、あるいはクローズを使い分けながらやられたのかなと思います。ただ、その後、常に江口座長も、各会の議論のポイントについては報道にお答えになっていらっしゃいました。我々としても、その場においてしっかりと我々の条例の考え方を述べ、そして、同条例の整合性を図る。我々からしてみると、職員の公正な職務を確保することを通じて県民の利益を守るという理念、考え方、これを一切曲げる考えはありませんでしたから、しっかり主張させていただくことはさせていただきました。特に、対象とする事案がいつまでのものなのか、あるいは我々の任命権者、知事もそうですし教育長もそうです。任命権者からの申入れはどこに向かってやるのか。議会、今回会派で4分の1の賛成。ここの前に持っていくのは、我々としては受け入れられない。やはり議長に申し入れて、議長がそれを受けて審査会を立ち上げて、事実関係を調査していくということ。ここの接続部分ですよね。ここも強く求めました。こういう協議を行ってまいりました。結果、ほぼ我々の申し上げていることは取り入れられて、同条例の整合性は図られたものと思っています。もう一つは、我々の条例って、措置としては氏名と行為は、公表までなんです。しかし、議会の政治倫理条例は、我々が申し入れれば、それを審査する審査会を立ち上げる。立ち上げるためには委員を任命しなければいけない。これは、議案を出さなければいけない。議案を出すときに、この段階で、当該議員とその行為を公表しなければなりません。ここがまずあると。かつ、その重大性によっては陳謝の勧告のみならず、最終的には議員辞職勧告まで行う、こういう規定になっています。だから、我々の条例が、氏名と行為の公表にとどまるのに対し、県議会議員については、今回の政倫条例において、より強い措置を、必要な場合により強い措置が取れると判断をします。ただ、その接続部分においては、事案が適正に取り扱われるように、我々としても検討会議でしっかりとものを言わせていただく、そういうことです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "ワンヘルスへの質問が相次いだことの受け止めと見直し",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "今議会は、ワンヘルスについての質問が非常に多かったと思います。これだけのワンヘルスへの質問が相次いだことへの受け止めと、行革審の議論をしているのは承知の上ですが、議会のやり取りなどで、ここは見直したほうがいいと感じられた部分などがあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "ワンヘルスについては、繰り返し、いろんな代表、一般質問等、あるいは委員会でも答弁申し上げましたが、その理念の正しさは御理解をいただけたかなと。ただ、理念が正しいからといって、その施策、事業の妥当性、あるいは費用対効果等の検証がしっかり検証なされるべきだということは別問題だと思っています。今回の、いろいろな県民の皆様からも疑問に思われている点は、私たちの説明不足、不丁寧さに起因するところが多いわけですが、「ワンヘルス」という言葉だけが踊って、ワンヘルスの関連事業を、安易に条例とか、あるいは推進行動計画に掲示されているものを関連予算として上げてきた。そういう取扱いによって、予算規模が大きいと受けとめられてしまったと。これが、まず第一だと思います。かつ、またそれぞれの個別の事業についても、より御丁寧に御説明していくべきだったと思っています。特に、御指摘を受けているセンターについても、保健環境研究所と家畜保健衛生所という老朽化した施設の老朽改築を主とするものであることを私自身もしっかり説明してきたかというと、そこは抜けていたなと。ワンヘルスセンターの整備というきれいな言葉で、あたかも全く新しい施設を造るかのように言ってきてしまったところは、本当に反省しなければいけない。こういったことを議会においても、今回、改めて御指摘をいただき、その上で、これからのワンヘルスを、今、一生懸命取り組んでいただいている皆さまがいらっしゃる、自治体も含めて。そういうものも踏まえながら、このワンヘルスの中核的部分は何であるのか。そして、それを中核として、どういう体系で進めるべきなのか。県民に御理解をいただきながら、正しい我々の行動変容を促していくための取組はどうあるべきなのか。こういったことを、今回の行革審の御議論も踏まえながら、我々自身も同時に、今、いろいろ議論をしています。そうやって取組もしていきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "IRの庁内検討体制と検討スケジュール",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "もう一点あります。IRについて、補足で伺います。慎重に検討するというお言葉がありましたけど、庁内で検討するために会議体を何か設けるだとか、また、外部有識者を設けるなど、今現在で何か考えられていることがあるのかと、検討のスケジュール感について、何か今、考えられていることがあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "いや、今の段階で庁内の検討体制を具体的には考えていませんが、全く我々、福岡県においてIRが議論の俎上に上ったことがありませんでしたので、担当課にも担当職員がいません。非常に職員の負担も重くなりますので、まずはIRの担当職員を明確にしなければいけないなと思っています。その上で、どう進めていくか、これは先行した大阪とか、途中、国から認められませんでしたが、長崎とか、いろいろな先行した自治体の例も参考にしながら、やっていかなければいけないと思います。ただ非常に時間がかかっています。やっぱり大阪ですら、すらと言ったら悪いですけど、今、実現した大阪においても、この実施方針を定めるまでに4年以上かかっています。それから、長崎は、たしか私の記憶だと、途中で知事選とかも入った関係もあったのかもしれませんが、申請までに6年ぐらいかかったと思います。そういったことがあってまして、やはり先ほど申しましたようにいろいろな御意見があります。プラスもあればマイナスの面もあるでしょう。いろいろな観点から慎重に検討をしていって、各自治体ともやろうと、実施方針を定めることになっています。さらに、県議会に諮るためには、その後に事業者の、世界中の事業者に向けての公募を行い、審査を行って、選定をする。その選定した事業者と一緒に整備計画をつくる。そこまでやって、さらに、もちろん首長さんの同意は要りますが、住民の皆様方の意見を反映するための手続も必要である。こういうことをやった上で、県議会に議案として出すことになります。これだけでも、大阪の例を見ても、実施方針を定めた後、1年以上かかっていたかと、たしかあの当時、記憶していますので、数か月でというのは非常にスケジュール的にはタイトだと思いますし、また、十分に県民の皆さま方の御意見をお伺いしていく丁寧さを欠いてはならないと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "12月議会での議決を目指す大任町長のスケジュール感",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content: "今のIRの質問に関連して、今、4年、6年というお話がありましたが、永原町長は次の12月議会での議決を目指しているとおっしゃられています。そのスケジュール感に関して、知事としてはどう受けとめられていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "永原さんもアイデアマンでいらっしゃって、また、気の早い方でもいらっしゃるんですが、永原さんが何をもって12月、つまり永原さんのスケジュール感は、来年の5月から国の募集が始まるので、これに間に合わせるにはという逆算的におっしゃっていると思うんですが、今申し上げたようなことでありまして、ここは丁寧にやっていかなければ、県民の皆さま方の同意なくしてこのような巨大な事業、また社会的影響も大きい事業を進めるのは難しいだろうと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content: "今日、お話を伺うということですけど、現実的に12月議会で議決を得るのは、知事としては難しいと思われますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "12月の議会はすぐですから。大体1か月後には議案を代表者会議に説明することになります。1か月、つまり4週間ぐらいです。先ほどからの御説明を聞いていただければ分かるかなと思っています。ただ、永原町長が議会の議決をイメージしておられるか、今日、担当部局からはお伺いすることになると思います。やろうよという方向性の議決を出してくれということをお考えなのかも分かりません。ただ、それにしても、来年5月以降の半年の間に、さっき言ったような全ての手続を完了し、事業者も公明公正に募集して選定してということをやっていくのは、極めて、なかなか今までの事例から言うと難しいなと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "決算への附帯決議の受け止めと来年度予算編成",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "2点ありまして、まず決算特別委員会では、一般会計について附帯決議がつきまして、異例のことだと思います。来年度の予算編成に向けて、受けとめをいただいてよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今回、附帯決議をつけていただいた上での認定をいただきました。非常に議会の附帯決議は重く受け止めています。内容については繰り返して申しませんが、様々に県民の皆様方からの御疑問を、御疑念を受けて、さらには県政の不信にまでつながっていることを踏まえての附帯決議をいただいたと思っています。ここはしっかりと、附帯決議の中にもありましたように、事業の検証、費用対効果と事業を実施する妥当性、こういったものをきちんと検証しながら、来年の予算編成に臨んでいきたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "候補者が乱立する福岡市長選の受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "もう一点、県都の福岡市長選が迫っています。候補者が乱立していまして、立候補予定者説明会に18陣営おられたということで、前代未聞の状況だと思います。とはいえ、県内の一番の都市のリーダーを決める選挙になりますが、知事として受けとめをいただいてよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "本当に史上最多の立候補予定者がいらっしゃるということで、私も驚いています。4期16年、高島宗一郎市長が務められ、本当に福岡市を引っ張ってこられた。その市長が出ないということを突然表明されて、そういうことから、いろいろなお考えあると思いますが、我こそはということで手を挙げているんだと思います。市政に対して、私も市民の1人ですけど、いろんな受けとめ、考えを市民の皆様は持っていると思いますから、そういう選択肢がたくさん、選択肢がたくさんあるというと失礼ですけど、候補者の方がたくさん出られて、その主義主張が多数出て、そういう選択肢が多く示されること、これは民主主義の観点からいっても、いいことだと思います。ただ、非常に多くの方が出ると、再選挙とまで言われています。私も再選挙って経験したことはないのですが、票が割れるとそういうこともあり得る。そうなりますと、またその後、50日後にということになって、その間の市政の停滞も心配されますし、我々、今、非常に重要な時期ですね、副首都に向けても。副首都の問題だけではなく、福岡県の最大のエンジンである福岡市の市政が円滑にしっかりと進んでいってもらうことが県にとっても重要でありますので、本当に有権者の皆様方には熟慮、検討の上、御判断をいただきたい。私も市民の1人としてよく考えます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "IR誘致の可否を判断する時期",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "大きくIRとワンヘルスに関してお伺いしたいですけど、まずIRについて、最終的に、これから具体的な構想が明らかになってくると思うのですが、知事としては、どの時点で可否を判断しようと考えられているか伺えればと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まず、今日、初めてお話を伺うので、町長がというか、大任町としてどういうスケジュール感を持ち、しているのかをお伺いしてからの話とは思います。ただ、我々としても大任町に対しても、さっき皆さんに御説明したような、これまでの自治体での事例、それに要した時間、また法令上定められている手続はどういうものが必要なのか。これを改めて御説明をして、正確な認識を共有していきたいと思います。その上で、判断をしていくことになろうかと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "ワンヘルス等での藏内前議長への配慮の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "ワンヘルスについて、決算特別委員会とかで、藏内前議長が絡むFOFとか、九州の自立を考える会、筑後広域公園の多額の予算の投入だとか、県民の目から見ると藏内さんへの忖度というか、手厚い支援があったんじゃないかと見えると思うんですが、このあたりの知事の受けとめ、そういった配慮があったのか、お伺いできればと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "全体として、長い40年に及ぶ時間の中で、我々、また職員もそう、議員さんたちとの、これは藏内さんに限らず、議会と執行部、議員と職員との間に上下関係のような意識が生まれてしまい、その中で過度な配慮を行う。そこから生まれる慣例、慣行であるとか、いろいろな事象が出てきた。このことを反省しなければいけないと思っています。私も長く県にいた身として、もっと早く、踏み込んで改めるべきだったと強く反省しています。そういう中で、今回、ワンヘルス等々も含めていろいろなことがありますが、藏内前議員からの政策提案といったものはあっています。これに対して、藏内さんに限らず、我々は議員さんからのいろんな要望活動とか、いろいろな議会での議論等も含めた提案、提言、そういったものは大事にしていくという姿勢は変わっていません。住民の皆さんに身近な活動をしているのが県議会議員の皆さんであり、また、さっきのワンヘルス等について言えば、我々みたいな素人と違って専門家でもいらっしゃる。国際的な活動も展開していらっしゃる。こういうことを踏まえた御提案、御提言もあった。これについては尊重しながら考えてまいりました。ただ、そういった中で、この事業のあり方といいますか、事業の手法とか、そういった点については、行政として検討して、例えばワンヘルスパークにしてもそうですが、恒久的な施設が必要なのではないかという御提案がある。しかし、我々としても、いきなり恒久的な施設をつくるのは考えられない。県民の皆さん、市民の皆さん、地域の皆さんのニーズであるとか、あるいは苦情とか、いろいろなことをちゃんと捉えて、どういうところに立地するのが適当であるのかも含めて検証すべきだということで事業をやってまいりました。こういう行政としての判断を加えながら進めてきたと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "そうすると、藏内前議長への特段の配慮はなかったということで認識されてるんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "その特段の配慮というのを、あれですけど。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "結局、県民から見ると、予算上、ほかの議員よりも手厚い支援とか配慮があったのではと見ざるを得ないと思いますが、その辺はどう考えられてますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "藏内さんは、非常に長く務めておられ、議員としても活動しておられ、また、獣医学の分野の専門家、博士でもいらっしゃる。非常に知見、知識の広い方であり、長い経験の中で、住民の皆さんのお声もよく捉えていらっしゃる。確かに、いろんな面での御提案はあったと思います。そういうことから言えば、いろんなところで藏内さんの意見が反映されたのではないかという見方もあろうかと思います。確かに、出発点になったところに、藏内さんの御提案があったものはあるわけです。我々としても、その中で、是は是、非は非として、どのような手法をもってやっていくべきなのか。あるいは、無理なものは無理であるということは申し上げてやってきているところです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "FOFへの支援など行革審の提言前の見直し",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "もう一点、決特で、FOFへの支援を見直すというお話ですが、答弁としては、行革審の提言を踏まえて、県の方針を見直していくという考えですが、総合計画を今作らなきゃいけない段階でもあり、見直すべきものは行革審の提言を前に見直したほうがいいのではと思うんですが、その辺は知事、どうお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "おっしゃるとおりです。いろいろなことがあります。総合計画もありますし、FOFについては、賃貸契約の更新の期限とかもあります。それを逃すと、また長くなって、貸主の方にも迷惑をかけることになります。そういったいろんな条件を踏まえて、行革審の御審議は御審議としてやっていただき、そして受けとめなければいけないわけですが、同時並行的に、我々としてもいち早く見直すべきものはやっていきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 23,
        title: "百条委員会と第三者委員会に期待する調査",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "産経新聞",
            content: "9月議会で設置が決まった百条委員会のことですけど、百条委員会と、既に設置されている第三者委員会を含めて、こちらの疑惑に対する解明が期待されるところなのですが、一方でハードルが高いとも言われてまして。知事として、どのような調査を期待したいか、当事者にどのような態度で臨んで欲しいのか、お願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "私も、百条委員会の設置について、設置そのものに反対する理由はないと思っていました。そして、一方で第三者委員会もあるわけですけど。いずれにせよ、何が大事なのか。何より大切なのは、どんな手法を使おうと、どんなことを通じようと、公平公正な調査によって事実が明らかにされる。このことが重要なわけであります。そして、それをもって改革を前に進めていくことが重要なわけでありますから。百条委員会と第三者委員会とも、私も、あの日、役割分担ということを申し上げましたが、確かになかなか難しい面があると思います。簡単に連携といっても、第三者委員会としてのルールがあって、第三者委員会から資料を出したりということは、できないところもあるのかなと思います。ここをどう、議会の百条委員会と第三者委員会の間でお話をされるのか、少し見ていきたいなと思っています。いずれにしても、今回の第三者委員会、あるいは百条委員会によって明らかになった事実に基づいて、県民の皆様の利益全体のための改革を進めていく。このことが重要であり、このことにおいて、何ら変わるところはありません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 24,
        title: "給与全額カットと知事としての責任の示し方",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "最終日の本会議で、知事の給与カットは発言されたかと思いますけど、これによって知事としての責任の示し方は果たされたとお考えなのか。もしお考えでないのであれば、どのように示していくのか。その示し方の中に、知事として職を辞されることも含まれるのか。お願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今回の給与を3か月、100%減額する、ゼロにする。その間に支給される期末手当もゼロにする。こういうことを提案して、認めていただきました。これは、今、一連の問題で、県民の皆様からの県政に対する信頼は損なわれている。このことに対して、県政を預かるトップとして、今、この責任を明らかにすべきであると考えて提案したものです。これについては、私自身が考え、私自身に対して私自身が課したことでありまして、議員さんとか、他の職員さんとか、そういう方々がどうするのか、こうするのか、そういうものを先取りして言ったこと、考えたものではありません。かつ、今回のこの措置をもって評価をしていただこうと、そういうことを考えているものでもありません。これから、私の給与もゼロにする。同時に、先ほどからいろんな改革の話が出てます。ワンヘルスもそうですが、いろいろなことについて、ゼロベースで見直していかなければいけない。ゼロとゼロだということで、その思いも込めて、今回、御提案をしたところです。また、今後について、第三者委員会等でも、今からいろんなことが確認されてくると思います。その事案の重大性によっては、さらなる追加措置も、当然、考えると思っています。そして、こういった調査、検証を踏まえて、しっかりと改革を進めていく。そして、その改革が今どこにあるのか、これから何をしようとするのか、何ができているのか。こういうことを県民の皆様方にお示しし続ける。これが私の責任であると思っていまして。覚悟と時間とかかるかなと思ってます。40年来の慣習を改めていくのは、言うは易く、難しいところは現場においても随分あります。現場の職員との意見交換をしても。一つ一つのことを今から相談に乗り、潰していき、改めていき、新しくつくっていく。このことが必要になります。だから、時間と根気が要りますが、覚悟を持って、徹底的に改革を進めていく考えです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 25,
        title: "室見川清掃への部長招請は不当要求に当たらないか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "決特で自民党の議員が県土整備部長に、室見川の清掃に来ないかという要求があって、県土整備部長が行くというやり取りがあって、一見、見え方的に、不当要求に当たるんじゃないかと私は感じたんですけど。その辺、知事としてはどう考えられてますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "その具体的な言葉のやり取りを私も聞いてないので、どういう口調であったりと思いますけど。圧力的に、来ないかんやないか、これはまずいと思います。ただ、私もいろんな海岸の清掃とか、この間も高校生の皆さんとクリーンアップ大作戦とかやりました。その事業を所管している課長さんや部長さんたちにも、その現場を見てほしい。また、地元の皆さんの声も聞いてほしい。こういう思いはあるんだと思うし、市町村が一番住民の皆さんに近いですけど。県はよく中二階とか言われますけど、県の職員も現場に行って、皆さんのお声を聞いて、そして施策に生かしていく。この姿勢は必要だと思ってます。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-11-10",
    title: "令和8年11月 知事定例記者会見",
    held_at: "2026-11-10",
    youtube_url: "https://www.youtube.com/watch?v=307Gkh8_LZI",
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title:
          "JAXA・福岡地所とのパートナーシップ協定を全国で初めて締結します",
        summary:
          "県・JAXA・福岡地所の3者で、地域で宇宙産業を育てるエコシステム（生態系）の形成に関するパートナーシップ協定を11月26日に締結します。JAXAがこうした総合的な協定を地方公共団体等と結ぶのは全国初です。同日、天神ビジネスセンター2に宇宙ビジネス支援拠点「F★SBAL（エフスバル）」を開設し、宇宙分野への新規参入を目指す県内企業などを専門家が伴走支援します。午後には記念イベント「Fukuoka Space Business Innovation Day」を開催します。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/302556.pdf",
        detail:
          "■協定の内容\n福岡県・JAXA・福岡地所の3者が連携し、地域で宇宙産業を育てるエコシステムの形成を推進します。持続的な宇宙ビジネスの創出と関連産業の集積を実現する仕組みをつくるもので、11月26日に締結します。\n■3者の位置づけ\n・福岡県…宇宙関連の企業・大学などが集積し、新たな宇宙ビジネスが次々と生まれる宇宙産業クラスターの形成を目指しています。9月30日には国の地域未来戦略に基づく宇宙産業分野の地域産業クラスター計画を策定し、国との協議も整いました。人工衛星のサプライチェーン強化や衛星データを活用した新たなビジネスの創出を図り、アジア太平洋地域を代表する宇宙ビジネスの創出拠点を目指します。\n・JAXA…九大発ベンチャーQPS研究所の小型レーダー衛星（県内のものづくり中小企業17社が製造に協力）に代表される県内企業の技術力、宇宙分野に強い大学・研究機関、県の宇宙ビジネス振興の取組を評価し、全国に先駆けるモデルケースとして地域での宇宙産業エコシステムの形成を目指します。\n・福岡地所…同社が運営するインキュベーション施設に多数の宇宙関連企業が入居しており、この場を活用して宇宙関連企業とディープテック分野の異業種企業のコミュニティ構築を目指します。\n■期待される効果\nJAXAによる県の取組の国内外への発信、福岡地所によるビジネスマッチングの場の創出、県への官民投資の拡大、人材育成、県内企業の宇宙ビジネスへの新規参入・事業拡大、スタートアップの創出などが期待され、宇宙関連産業のさらなる集積と雇用の創出につなげます。\n■宇宙ビジネス支援拠点「F★SBAL（エフスバル）」\n正式名称は福岡スペースビジネスアクセラレーションラウンジ。協定締結と同じ11月26日に天神ビジネスセンター2に開設します。同ビルにはQPS研究所やオガワ機工、東京大学発のアークエッジ・スペースなどがすでに進出しており、サプライチェーンを形成する企業とのつながりを重視して拠点を構えました。宇宙機器分野は高い品質基準や特殊な製造技術が求められ、県内の製造業が技術転換して参入するための知見・技術支援・ノウハウの不足が課題とされています。F★SBALでは、新規参入・事業拡大を目指す県内企業や宇宙分野での起業を考える方の相談を受け付け、人工衛星・衛星データ・宇宙食などの専門家である「福岡県宇宙ビジネスプロモーター」やJAXAの専門職員が事前申込制で伴走支援します。県職員が常駐し、相談をスムーズにつなぎます。会員500超（うち企業240社）の産学官連携組織「福岡県宇宙ビジネスアライアンス」のネットワークも活用して利用を呼びかけます。\n■記念イベント\n11月26日午後に「Fukuoka Space Business Innovation Day」を開催します。九州大学出身の宇宙飛行士・若田光一さんが基調講演を行い、トークセッションのモデレーターは「なかじー」こと中島浩二さんが務めます。事前登録制で、参加は無料です。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 1,
        title: "JAXAとの協定がこれまでの協定と違う点と福岡の強み",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "今回、全国初となる地域宇宙産業エコシステム形成に関するパートナーシップとのことですけど、端的にこれまでの自治体の協定とどういったところが違うのか、また、なぜ福岡なのかという地域の強みみたいな、全国と比較したときに、そういったところについて、改めて伺えますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "強みといいますと、福岡、我々の宇宙産業関連の既にビジネスアライアンスを持っておる。500の会員、うち240社の企業が参画している。この中には、宇宙関連の既に事業を行っていらっしゃるQPSとか、あるいは衛星の製造に関わっているようなものづくりの企業が参加しておられます。さらにまた、大学や研究機関、九州大学はじめ、九州工業大学等、集積をしていまして、新たな宇宙ビジネスを創出していく拠点として、非常に有望なポテンシャルを有する地域であると、ここをJAXAで御評価をいただいたものと思っています。",
          },
          {
            speaker: "secretariat",
            speaker_name: "先端技術産業振興課",
            content: "JAXAも、いろいろ各県と協定は結んでいます。例えば、山口県であれば衛星データ活用に対する協定を結んでいますし、熊本県でも衛星データを使って、災害がどれぐらい起こっている、災害の推定を行うような協定も結んでいます。佐賀県では、教育や人材育成に対する協定を結んでいますけど、今回、地域にエコシステムをつくっていこうという協定は、我々のポテンシャルを高く評価いただいて、全国初めて、こういったエコシステム形成に向けたパートナーシップを結んでいただいたということになります。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "結局、分野、分野ごとの協定ってあるけど、総合的に宇宙関連の産業の育成を目指す、生態系をつくる、エコシステムをつくる、こういう考え方でJAXAが地方公共団体等と提携を結ばれるのは、全国で初めてだということになります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 2,
        title: "宇宙分野への新規参入の数値目標",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "知事として、例えば何年までに何社の新規参入を目指すとか、何かしら目標みたいなものがもしあれば。",
          },
          {
            speaker: "secretariat",
            speaker_name: "先端技術産業振興課",
            content: "宇宙ビジネスアライアンスは、今まで宇宙ビジネス研究会を設立してまして、令和2年からやってきたんですけど、今回、11月にビジネス寄りのビジネスアライアンスという改組をしますので、今回、そこの会長だとか、いろいろ役員の方に、今後の目標はまだ数値的にないですけど、これからそういう数値目標についても立てていきたいと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 3,
        title: "県が宇宙産業支援に力を入れる理由",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "そもそも福岡県が宇宙産業支援に力を入れる理由として、宇宙産業にどういうところを期待していて、福岡県としては、どういうところに強みがあると考えているのか、改めて教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "宇宙関連産業は、非常に裾野が広いんです。うちでいえば人工衛星。これを1つ作るにしても、ものすごい技術、精度の高い部品の製造力が必要ですね。うちの県はやっていませんが、ロケットもあります。あるいは、人間が宇宙空間でこれから長期にわたって生活をしていくとなると、食事の問題、生活衛生の問題等々、我々が地球上で暮らすのと同じことが必要になってきます。だから、宇宙産業は非常に裾野が広い。そして、打ち上げられた衛星等から得られる地球上のデータ、宇宙空間のデータ等も含めて、これをどう活用するか、ここがまたビジネスにつながります。防災もそうです。あるいは防衛もあるかもしれません。さらには産業関係でもいろいろなデータをいかに活用していくか。無限にその可能性は広がっていきます。つまり、産業として、ビジネスとしての裾野が広く、これからまだ我々が知り得てない分野も含めて広がりがある。こういう産業分野を我々は切り開いていきたいという思いで、この宇宙産業の、産業クラスター計画をつくる。国にも認めていただいたところです。我々のところはなぜそれができるか。やはり福岡は、特に北九州は、工都北九州と言われますが、北九州エリアを中心にして、ものづくりのDNAや技術。今回、久留米もそうなんです。QPSの衛星に協力している企業は、久留米が中心になります。県内全域にわたって、ものづくりの技術の企業が多い。非常に高度な技術。これは、1つには自動車産業のおかげもあると思うんですよ。そういうところで磨いてきた技術が、さらにもう一段すると宇宙にも使える。こういうことがあった。そういう企業が集積しておる。また、それを支えるには人材も要ります。そういう人材を育てる大学、研究機関が集積している。こういう我々の底力といいますか、福岡県の強みを生かして、この宇宙産業のクラスターを形成していきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "協定を結ぶ3者それぞれの役割",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content: "先ほどスライドで、協定の効果で御説明いただきましたけど、改めて3者が持つそれぞれの具体的な役割について、知事として、何かイメージがあれば教えていただけたら、よろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まず、我々、行政として福岡県の役割としては、アライアンスを核として施策を展開し、そして、県内企業の皆さんが新たに技術転換を図って、宇宙分野に参入をしていただく。そういうことを支援していくということです。そして、県内の中小企業には限りません。中小企業の皆さん方にとっての新たな地平を切り開いていくことができる。そして、JAXAに期待する役割としては、我々、当然、福岡県としてこうやりますと、私ももちろんそうですけど、宇宙、素人であります。専門家でありません。JAXAからは専門的な助言、アドバイスをいただく必要がある。また、JAXAにいらっしゃる相談相手になっていただく専門家の方による、直接、県内企業に対して技術指導をしていただくことも期待していますし、また、JAXAの持つ海外ネットワークも使って、福岡県の取り組みを全世界に発信をしていただく。そうすることによって、国内にとどまらず、海外からの投資も呼び込みたいと思っています。それから、福岡地所ですが、当然、これも場所を提供していただくという役割。それと、いろいろなイベントを開催していただいて、宇宙関連企業と、それと今は異業種の企業に、こういう方々が入ってきていただく。このマッチングをするためのイベントを開催する。そういう役割を期待しているところです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "宇宙産業への官民投資39億円に対する今回の取組の寄与",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content: "先ほど地域産業クラスター計画のお話がありましたけど、宇宙産業に累計39億円の官民投資を促す予定ですが、そこに対しての寄与、どのように期待されているか、今回の取り組みがどれくらい寄与するかとか、期待感があれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "産業クラスターに対する寄与ですね。当然、我々、国内外からの新規の投資をまたつくっていくことになります。ここにおいて、具体的な我々の取り組み、目に見える形で「F★SBAL」という拠点をつくる。そして、それを取り巻くアライアンスという組織をつくり、動かしていく。実態的な動きが見える形になっています。いくら我々がいろいろ施策を言っても、投資家の皆さん、あるいは企業の皆さんなりに、実際的に何やっているのか、何が実装されてきているのか、ここが見えなければ投資には結びつきません。そういうことが非常に見えてくる。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "藏内前議長の会見の受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "先日、藏内さんの会見がありました。知事御自身も、藏内さん御自身の言葉で公の場で発言すべきだとおっしゃっておられたと思います。会見を見られての受け止めについて、伺えますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "会見の当日も皆さんにお話をさせていただきましたが、私も申し上げていたのは、8月まで藏内さんは県議会議長という重責を担われた。議会のトップでいらっしゃったことであります。この方が辞職をされることになったわけで、藏内さん御自身の言葉で、公の場において、きちんと説明をしていただくべきであると、かねてから申し上げていました。そういった意味からは、先日、会見を開かれたのは、藏内さんとしての説明責任を果たす一歩であると思っています。ただ、今回の会見をもって、全ての問題、事実関係が明らかになったわけではないと思います。これから、第三者委員会、あるいは百条委員会において調査、検証等が行われますので、藏内さんにおかれましては、こういった調査に対して、今後とも積極的に協力をしていただきたいなと考えます。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "何か内容部分で指摘だったりとか、説明に例えば県側の理解と齟齬があったりとか、そういった部分の認識はありますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "個人の御会見ですので、具体的に個々の発言についてコメントは差し控えます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "ワンヘルス政策の進め方の総括と今後の検証",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "藏内さん、会見で、ワンヘルス施策については私しか分かってなかったような趣旨の言葉を述べられて、周辺が自身に率直な意見を言えなくなっていたことも反省しているようには映りました。その中で、FOF事務所の設置や県費の負担などを巡っても、政策決定の経緯について疑問の声もあるようです。行革審も進んでいますけど、知事御自身として藏内氏の影響力も含めて、これまでのワンヘルス政策の進め方をどう総括しており、県としての責任及び今後どのような検証、見直しを進めるか、いま一度伺えますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "藏内さんの御発言の中で、ワンヘルスについて自分しか分からなかったという意味のことをおっしゃったと聞いていますけど。ただ、このワンヘルスは藏内さんが提唱をされたものでもなく、既に世界においては、かなり前から取り組みを進められておって、国際的にもその重要性が認知をされています。国においても、厚生労働省でワンヘルス対策推進室が設置をされ、国としての取り組みも進められています。こういうことですので、ワンヘルスについて藏内さんしか分からなかったは、少し言い過ぎではないかと思います。藏内さんは獣医師であり、その分野において専門家でいらっしゃいますが、しかし、ワンヘルスの概念は非常に広いものがあります。人と動物の関係のみならず、生き物、生きとし生けるものが生きるこの地球、地球環境の健全性をしっかり守っていかなければならないというのがベースにある。環境問題は非常に幅広く捉えられます。こういうことも我々は捉えて、ワンヘルスの理念・目的を捉えて、様々に施策を検討し、実施をしてきたものです。そういう中で、行革審において、今回、我々の取り組んできた施策・事業について、この妥当性等について検証をしていただくことを諮問しています。この政策決定プロセスについては、しっかりと我々、行革審の場において御説明をしてまいりたいと思います。端緒がいろいろございます。例えば、ワンヘルスの基本条例等は議員提案によって定められた。その基本条例において、かなり広範な分野で施策分野が規定をされて、それに基づいて推進行動計画をつくり、その関連施策を公表することが条例で定められています。こういったことで我々も動くと、整理も進めています。あるいは、議会の御質問、本会議等において、代表一般質問等での御質疑があり、ワンヘルスの取り組み。例えば、ワンヘルスボンドの発行とか、そういう御提案もありました。そういうことを端緒として、我々検討して進めてきたと。あるいは、それ以外にも、議員さんたちの日常活動の中における御提言、あるいは御指摘、要望を大事にしてきていますが、当時の藏内議員も含め、いろいろな議員さんからの御提案があれば、それを検討して、施策の実施を検討してきたという経緯です。そういった様々な施策検討の経緯について、行革審において、我々は御説明をちゃんとしてまいりたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "百条委員会の初会合への期待",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "本日、議会、百条委員会、初会合がございます。こちらに対して、知事として関心を寄せられているとか、ないしは注文だったり、そういったところに対しての現時点の所感を伺えますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "百条委員会については、今日、1回目の会合で、委員が選定をされて、会合が開かれる。我々としても、県政に対する信頼、県民の皆さまからの信頼について取り戻すというか、様々な改革を進めています。百条委員会において、議会が自らの自浄作用を発揮して、実態を解明し、そして議会改革につなげていくという目的で活用されると思いますので、百条委員会の公正、透明な調査、そして、検証が行われることを期待しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "麻生コンクリート工業のJIS認定取り消しの受け止めと県内への影響",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "福岡に拠点を置く麻生グループの麻生コンクリート工業様が、JISに適合しないということで、昨日、経産省から認定を取り消されたと発表がありました。そのことについて、受け止めと、県内の影響について、現状持たれている情報がありましたら、いただいてもよろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "この問題は、安全安心に関わる問題でありますので、極めて重大な問題であると思います。JISに適合しないコンクリートの使用物件、そして、その使用部位、どこに使ったか、現在、麻生コンクリート工業が調査中でして、県はその進捗状況について、麻生コンクリート工業から報告を受けているところですが、県の発注工事も含めて調査を行っています。我々といたしましては、既に、この問題が発覚した段階で、早急に対象現場及び当該コンクリートの使用箇所について報告をするよう求めています。本日、改めて、麻生コンクリート工業に対して、早急に対象の現場、当該コンクリート使用箇所について報告を行うように求めたいと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "ワンヘルス関連予算「5年で4,378億円」の意味",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "先月の行政改革審議会で、ワンヘルス政策の関連予算が過去5年で4,378億円に上ることが公表されました。改めて、この数字について、知事の受け止めを伺えればと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "受け止めというか、少し御説明をすべきかと思います。まず、ワンヘルスの関連予算、なかなか捉え方が難しい言葉かも分かりませんが、ワンヘルスの関連予算で申し上げますと、結論から申し上げますと、59億から4,378億円になっていますが、この59億という説明してきた数字から4,378億円に予算そのものが膨らんだとか、あるいは増額したとか、そういうものではありません。また、4,378億がワンヘルスを主目的として予算を計上しているというか、事業を行ってきたものではない。どういうことかと言うと、議員提案によって成立をしました、ワンヘルス推進基本条例の9条に基本方針が書かれています。この基本方針に基づいて、ワンヘルス推進行動計画を立て、そこに計上する施策について公表することとされているわけです。こういう基本条例の基本方針に基づいて、どういうようなものがあるかというと、例えば環境保護に係る、CO2の排出量を下げることが、今、カーボンニュートラルの求めがあるわけですが、こういうことにつながるような道路の渋滞対策、道路整備、あるいは漁場の整備事業など、いわゆる人々の健康を守る、あるいは地球環境を守るといったワンヘルスの大きな概念の下における、その大きな目的に沿うような施策を幅広く捉えると、4,378億となっています。この道路整備とか漁礁の設置、あるいは藻場の整備について、例えば、道路整備ですと、要するに59億円も4,300億円もベースは同じです。同じ年に計上した予算となります。この道路整備がどういう目的、あるいは効果を出すか。例えば、防災減災、あるいは産業基盤のインフラ整備となる。こういったことにもつながるわけで、1つの事業がいろいろな目的に沿う、効果を出すものはたくさんあります。魚礁、漁場の整備もそうです。環境という面では、ブルーカーボンの定着になりましょう。ただ一方で、私もよく一石三鳥の事業だと申しますが、水産業の振興、生産者の皆さんの収入の向上といったことにもつながる。藻場が復活すれば稚魚が住んで、お魚がたくさん取れる、こういうことになる。だから、同じ事業でも様々な目的、効果があるわけでして、予算の編成概要等でも、よく再掲という形で掲げてありますが、同じ事業で、この柱にも上がるけど、こっちの目的の柱にも上がっているものがある。そういう捉え方をして、ワンヘルスについて分類すると、4年度から8年度までの5年間の金額を集めると、4,378億円。これは、どうしてそういうのを出したのとなりますが、8月25日の行政改革審議会において、行革審として公正に検証するために、基本条例に基づく行動計画に掲載されている全ての事業が知りたい、これを見る必要があるという求めがありました。こういう要請を受けて、全庁的な調査を改めて行って、その結果をまとめたものです。これが4,378億です。これまで、我々、59億がワンヘルスの関連事業と申し上げてまいりましたが、これと、ベースとなるものは同じです。4,378億の中に59億円も入る。ただ、くくり方が異なるといいますか。では、59億は何だったんだというと、これは今回、改めて行動計画に計上されたもの、捉えられているものを全部上げたものではなく、当初予算に、財政課でつくって皆さまにもお配りしますが、編成概要というものがある。この編成概要が施策のいろんな柱、目的ごとに区分されます。この中で、ワンヘルスの推進という区分で公表してきた、同じ4年度から8年度までの5年間の類型が、59億と我々は説明をしてまいりました。こういうことでして、この2つの金額、あくまでこの条例に基づく考え方、あるいは予算編成の方針に応じた考え方、こういった分類、仕分け、くくり方、こういうことで分けた結果でして、予算を膨らませたとか、そういうことではありません。この2つの金額の違いについて、今、私が口答で申し上げてもなかなか分かりづらいと思いますので、県民の皆さまにも御理解いただけますように、Q＆A方式も使いながら、県のホームページの改革の地図を通じて、具体的に県民の皆さまにも御説明、発信をしてまいりたいと考えています。今後の施策の在り方につきましては、行革審で御審議いただくことでしておりまして、この行動計画、編成概要ベースでの関連予算についても、結局、ベースが同じですが、この審議会の御答申を踏まえて、今後、ワンヘルス施策として取り組むべきものは何であるか、どういう体系で取り組んでいくべきかについて整理をしてまいりたいと考えています。少々分かりにくいと思いますが。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "行革審で政策決定の政治的プロセスを検証するか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "ほかに質問したい人があると思うので、手短に御回答いただければと思うんですが。行政改革審議会で、政策が決まるまでの政治的なプロセスは、今、検証の対象外となっています。これについて、知事は、審議会の場で説明するとおっしゃっていますが、改めて、諮問を考えたり、何か別の形で、例えば残されている公文書でできる範囲で検証してもらうなど、何か方針を転換されたり、何か考えていることはありますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "公文書？",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "例えば政策が決まるまで、議員からの提言があったとか、そういった公文書が残されていた場合、それを基に検証することも可能なのかなと思うんですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "もちろん、そういうものがあれば出します。先ほどお話ししましたが、行革審に対しては、このワンヘルス政策の検証を行っていただく。というのも、施策の必要性を検証して、評価をしていただいて、施策の体系化を行うことによって、今後の施策の在り方を検討する。これを目的として、諮問をしています。ここは御理解いただけると思います。当然、それを行革審としても、客観的なデータを用いて費用対効果等の観点から個別事業の検証が進められると聞いていますが、ただ、どういう経緯で、端緒がどうで、あるいは政策形成過程においてどういう議論が行われたのか、こういうことは、議会や議員からの提案であったり、あるいは協議であったり、いろいろなことがあっている可能性があります。このことがあれば、それについては、その事実、過程についても我々は行革審に御説明をしてまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "ワンヘルス事業への藏内前議長の影響の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "最後の質問ですけど、議員の方からも巨額になったワンヘルス事業については、藏内前議長の影響があったのではないかという声もあります。これについて、知事は、そういったものはないと認識されているんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "巨額になった、さっき四千何百億円については御説明をいたしましたが。藏内議長を含めて、いろいろな政策提案はあっているわけです。当時の藏内議員を含め、いろんな議会、議員からの政策提言、あるいは御指摘、御質問等を端緒として、施策を検討してきたものはあると思います。また、今、お尋ねがありましたような影響ですが、我々が政策の実施の可否を検討し、また予算を編成していく上において、どのような議員との接触があったのか、そういうことは調査していますので、そのようなことがあれば、今、申し上げましたような行革審の中でも明らかにしてまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "政治的プロセスを行革審の対象外とする判断の経緯",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "関連して質問ですけど、まず、行革審の政治的プロセスに関して、説明してまいりますという説明はございましたが、要するに、対象外とするお考えには変わりがないと、そうお聞きしてよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "行革審の方針ですので、私のほうがああしろ、こうしろということはないですが。ただ、行革審については、ワンヘルス施策の必要性の評価、あるいは施策の体系化、そして、今後の施策の在り方を検討することを諮問しています。こういうことから、いわゆる違法、不当な議会からの圧力があったのではないか。これについて、これをメインテーマとして追求することが行革審の目的ではないと、津田会長もおっしゃっておると理解しています。ただ、我々としては、検証の前提となる事業の検討・実施の経緯については、御説明をして、確認をしていただいた上で、本事業の施策の必要性がどうだということについて、検証していただくことを申し上げています。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "そうすると、対象か否かは行革審において判断されることであって、こちらからは説明するけど、行革審で決めてくださいという趣旨ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。行革審としては、第三者委員会とか百条委員会もそうでしょうが、第三者委員会など、いわゆる不正について追求する、問題があったものについて追求するという目的のものではありませんから、行革審としての本来的な任務として、繰り返しになりますが、本当にその施策・事業が必要なものであったのか、費用対効果は、あるいはそういうことについて、より施策を体系化する必要があるのではないか。今後はどうあるべきなのか。そういう行政施策について検証をして、答申をいただくというものです。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "一応、確認ですけど、もともとというか、現在もそうかもしれませんけど、行革審においては、政治的プロセスは対象外という判断がなされていたわけですけど、それに関して、そういう判断をどのような過程で行われたかですが、担当課から知事に対して、対象外としてよろしいかという問合せがあって、それについて知事が了承したのか。あるいは、知事がそのように指示をしたのか。あるいは、担当課と行革審の間で決められたことであって、知事は承知していない過程でそういう判断になったのか。その点については、いずれでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今、私が御説明しているのは、私も当初からそういう考え方でありました。ちゃんと事業の検討の端緒から、経緯から、そういったものについては全て御説明する。そこに議会、議員が関わるような事案についても、御説明をするという考え方でした。少し、行革審の、いわゆる政治的プロセスという言葉、その言葉の意味は少し捉え方が難しいなとは思いますが、私としては、当初から考え方は変わっていません。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "そうすると、行革審と担当課の間で、そういう判断がなされたという理解でよろしいでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content: "今、知事おっしゃられましたけど、まず、先ほどから知事もおっしゃっています費用対効果です。事業の評価をするのが行政改革審議会です。ただ、これも知事おっしゃられましたけど、評価していただくに当たりまして、どのように事業が実施までこぎ着けたのか、その経緯は県が説明します。そして、行革審の会長、副会長におきましては、その経緯は確認すると言っておられます。ただ、確認まではしますけど、そこにおきまして、その議論の中におきまして、違法ですとか、不当な議会からの圧力や忖度があって、事業化したものがあったのではないかという疑念に対しましては、その疑念について検証するとか、責任を追及することは行革審の目的ではないと、これは行革審の会長、副会長が言っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "FOFへの支援見直しの進捗",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "長くなるので、話が変わりますけど。9月定例会において、FOFについて、ゼロベースで見直すという趣旨の話があったと思いますが、進捗をお伺いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "アジア獣医師会連合のワンヘルス福岡オフィス、FOFへの支援につきましては、先般の決算特別委員会で申し上げましたとおり、活動実態に見合った支援に見直すという方針で、今、検討を進めています。この決特で、10月14日になりますが、御答弁申し上げまして以降、ワンヘルス総合推進課、担当課において、これまでに3回、FOFとの意見交換を行なったと報告を受けています。具体的に申しますと、これまでの3年間、団体としての活動実績はどうだった。それから、今後の事務所の規模感も把握する上での、今後の活動予定、計画はどうなっているのか。こういったことについて聞き取りを行なって、今、協議を進めているところと聞いています。現在の借り上げ物件の契約更新期限が近く迫っていますので、行政改革審議会で御審議をいただくことはやってまいりますが、これと平行して、我々としては、見直しについて検討は進めてまいりたいと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "藏内氏ら議会側へのヒアリングの必要性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "重ねて、行革審のことでお尋ねしたいですが、ワンヘルスは、そもそも藏内さんへの忖度があったかが最大の焦点かと思います。この政策自体が議員提案条例、藏内さんの主導した条例が基になっています。そうすると、藏内さんからヒアリングをするとか、せめて書面聴取とかも含めて、藏内さんの認識とか議会側の認識を問わないと、全体にどういう影響があったのかはなかなか判明しないと思うんです。そもそも検証するときに、知事の中で、藏内さんをはじめ議会側へのヒアリングであるとか、そういった選択肢は考えられていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "行革審がヒアリングをする？",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "行革審が舞台なのか、行革審で難しいなら、それ以外の協議体をつくってやるとか。事務方だけでやるのはかなり限界があると思うんですけど、政治的な判断として、そういったことをやる必要性については考えられなかったんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "藏内議員、あるいはワンヘルスの専門家といいますか、獣医学とか、あるいはワンヘルスに一生懸命取り組んでいただいている方とか、そういった方の意見等も、行革審において聞いていただければという思いは私も持っていましたが、行革審としても、非常に両側の立場もありましょうから、特定の方からお話を聞くというのは、かえって結論をゆがめることにならないかという御議論があったと聞いていまして。そういうことで、あくまで我々から御報告をする、御説明をする。その他、客観的なデータをもって、行革審としては判断していきたいというお考えであると聞いています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "意地悪な質問かもしれないですけど、知事としては、行革審がある程度、藏内さんの聴取とか、政治的なところまで踏み込めないだろうと見込んで、ある程度、政策的なデータに基づいたところまでで調査が終わるだろう、そういうことを考えてしたということはないですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "全くないです。だから、先ほどの御質問にあったように、さっきも少し話しましたけど、最初から私はいろんな事業の経緯、今後、審議の過程でも明らかになっていくと思いますが、我々としては、きちっとした事業の検討をして、各部局においても組み立ててきていますので、そこは、行革審の場において明らかにしてもらいたい、冒頭から思っています。その中で、しかし、端緒が議会の質問にあったり、あるいは政策提案にあったり、要望にあったり、いろんなケースがあるわけです、議会、議員の中に。そういうものは明らかにしていかなければいけないと思っています。そこは初めから御説明をしているということで。何かそこで隠すとか、よけるとか、そういう考えはありません。また、その必要もないと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "辞職後の藏内氏との連絡の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "8月に藏内さんが辞められて、知事としては、個人的に連絡は取られましたか？",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "全く取ってないです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "ワンヘルスについて、何か事務方を通して意見を聴取したりとか、そういうのもないですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "特に、事務方でということはないですね。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "特には、今のところございません。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "先ほど、FOF側と意見交換をしたと言っていましたけど。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "今、FOFは事務局長と、事務方と話をしています。FOFとしては、所長は藏内所長ですので、その辺、意思疎通はされていると思いますけど、私としては、今回、更新期限があるので、不動産の更新が迫っているので、見直しをしたいということでありますとか。実際、今後、意見する場合に、どういう活動をしようとしているか、実際、今聞き取りをしている最中でして、私は事務局とやり取りをさせていただいています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "ワンヘルス関連として事業を幅広く分類したことの妥当性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "最後、先ほどの4,000億円に増えた件について、そもそもワンヘルス条例の9条に基づいて、そういう分類をされてきたという話だったんですけど、これはそもそも妥当だったのかという認識をお伺いしたい。というのも、ワンヘルスというメインテーマがあって、それに紐づくことで、例えば道路も含めた予算の査定とか事業効果の評価は、そういったものが甘くなったという可能性はないのか、その辺も含めて。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "それは全くないと思います。道路事業は道路事業で、その必要性から部局でそこを判断して、予算要求は上がり、それをやっていた。ワンヘルスだからというのは、ワンヘルスの啓発とか教育、あるいは感染症対策、主目的はワンヘルスといいますか、人の健康あるいは地球環境の保全をみんなで守っていこう、そういう意識の啓発等に要する経費。これは、直接的にワンヘルスの目的予算。しかし、これはごくごく限られています。今御質問のような、それこそ四千何百億、先ほど申し上げましたように、県の全ての事業の中で、この基本条例で上げられておる、非常に概念的にも広いですから、地球環境、環境保全の問題から、あるいは農林水産業の振興に関わるものまで等々、そういうものまでを関わるものとして、目的に沿う、あるいはその事業を行うことが間接的にというか、少し遠いところも含めて、地球環境の保全に効果があるとか、そういうものを全て、今回、行革審の要請に応じて、我々区分をして上げたら四千何百億でして、そこの計上はそういうふうになっています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "今の行革審の枠組みで県民の疑念は払拭されるか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "最後、今回、行革審はそれも含めた検証になるんですけど、今の検証の枠組みで、いろいろ県民から向けられている疑念は払拭されると思いますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "ぜひ、行革審においても、我々、当然、来年の予算もあるんですけど、期間を区切ることなく、しっかりと見ていただきたいと思います。そこで御疑問があれば、疑念があれば、我々もそこにお答えするし、議会や議員が関わっているからといって、そこの部分を黒塗りで出すようなことは一切いたしません。そういうことはちゃんと説明をして、公正に検証していただきたいと思います。そういうことを踏まえて、我々としても県民の皆さまの理解が得られないようなそういう御判断で答申が出されれば、津田会長も、必要ないのではないかという事業については、はっきりと直言をすると言われていますので、そういったものについては廃止も含めて、我々は検討してまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "麻生コンクリートの県施設での使用状況と県の対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "麻生コンクリート工業の件に戻るんですけど、県の公共事業や公共施設でも使われているものがあるのかどうか、今の把握の状況いかがでしょう。また、本日改めて報告を求めるということですけど、何かこれまでよりも踏み込んだ報告を求めるのか、同じ内容を改めて求めるのか、そこはいかがでしょう。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今日、国土交通省の九州地方整備局からも、改めて麻生に対して指示が行われると我々聞いております。これを踏まえて、我々も改めて麻生に対し、県から先ほど申しましたような内容の求め、対象の現場、当該コンクリート使用箇所について、早急に報告を求めたいと思っております。こういった中で、今、お尋ねのように、県の公用・公共施設、様々ありますが、そこに基準に適合しないコンクリートが使用された可能性はあると考えております。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "あくまで現段階では、県としては、麻生コンクリートに報告を求めているというところで、例えば県として、資料を任意提出させて、独自に強度が足りているかどうかを確認するとか、建築基準法違反かどうかを認定したり、そういうところは特段考えてはいらっしゃらないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "当然、まずはここというのを我々も知りたい。県民の皆さまをいたずらに不安に陥れてはいけませんから、予測で言ってはいけないですけど。ただ、そういう報告を求めると同時に、もし建築基準法の規制対象部位に使用されていることが確認されれば、この当該コンクリートの品質、安全性について再度報告を求めます。そして、この報告の結果、品質や安全性が確認できないとなった場合には、是正計画を提出させます。そして、是正が必要な場合を想定して、大臣認定を含めた是正方法について、九州地方整備局、福岡市と今協議を行っているところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "JIS法違反などの法令に抵触する可能性もあるわけですけど、行政処分についても、そういうところを検討していくということになるんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "我々、建築業者じゃないので、直接、建設とか建築をやるところじゃなくて、その資材なので。",
          },
          {
            speaker: "secretariat",
            speaker_name: "建築指導課",
            content: "建築指導課です。建築基準法の違反に今回なる可能性もございますけど、まず、使用部位について特定をして、その後、是正が必要であれば求めていくとなりますが、直ちに建築基準法に基づく行政処分は想定しておりません。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まずは早急に調査して、どこに納めていたのというのを明らかにしてもらいたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "ワンヘルス政策決定の政治的プロセスに問題はなかったか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "行革審についても何点かお伺いしたいですけど、知事としては、いわゆる政治的プロセス、ワンヘルス政策の決定に当たる政策過程は、特段、問題はなかったという認識でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今、部局でも各部に対する調査、あるいは聞き取り、残されている事績、記録等を見てもらっていますが、現段階においては、特に議員からの圧力等々によってねじ曲げられたといいますか、その事業がどうこうということはないと報告を受けております。我々も、確かにいろんな施策、事業を、ワンヘルスに限らずいろんなことやります。実証事業も、モデル事業も、あるいは時限を切った重点施策として取り組む事業も、全てが成功して大きな効果を得るものではなく、中には目算が外れるものもありますが、それはそれでその都度反省をし、また見直しもしていかなければいけないわけですけど、ワンヘルスについても様々な事業が関連事業としても上がっていると思います。ただ、それを実施する過程においては、その必要性について、公益性等も踏まえて我々も検討した上でしていきます。先ほどから繰り返し藏内さんが話題になっていますが、私自身に対して、藏内さんからこの事業をつくってくれとか、あるいは予算を増やしてくれ、そういったことを言われたことは一度もありませんし、今のところ各部局においても、そういった圧力が記録において残っているものはないと聞いております。そういったことをきちんと行革審でも説明し、報告をして、ただ、その端緒等は、議会質問とかもあるわけです。そういった議会の、どういう端緒でこの事業は考えられるようになったか、議会、議員の関わりがあれば、そこも含めてきちんと報告をしてまいりたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "あくまで政治的プロセスには問題がなかったという認識は理解しますけど、一方で、政治的プロセスについて、県民から疑念の声が出ているのは事実かと思います。福岡市長選でも、ある種争点というか、言及する候補もいる状況になっています。そういう状況を考えると、プロセス重視という観点から、政治的プロセスに問題があったのかどうか、第三者委員会等で調べてもらうことも選択肢の一つなのかなと思うんですけど、そこはいかがお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まずは行革審に諮問しているので、その過程において明らかになっていくことは、我々も持ち得ている情報、残されている記録等について全て明らかにしますので、その中で明らかになってくることは非常に多いと思います。その上で、さらに何か不正があれば、また次のことを考えないといけないかもしれませんが、現段階においては、まずは行革審において、この事実関係も含めて説明をし、そして検証をしていただきたいと考えております。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "FOF事務所を想定より広く借りていたことの受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "FOFに関して、実態に合った支援を見直すということで、具体的には、スタッフの数が10人を前提に借りていたのが、実際はずっと5人でというところがあると思うんですけど、そこについては、そもそもある種言い値でというか、10人必要だというところで、結果として余分に広く借りていたということになる。そこについては、どのように受け止めてらっしゃる。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "我々も、福岡市、あるいは経済界等々も一緒に、アジア獣医師会連合の日本事務所、日本で初めて開設をされるということで、この誘致に取り組んだわけですが、それに当たって、日本獣医師会を通じて、FAVAとしての体制、規模を説明いただいた。それに必要な事務所として、今の場所を提案しているわけです。それが、いろいろなその後のFOF、FAVAの活動の中で、そこまでの人員体制が必要ではなかったということかもしれません。先ほど申しましたように、今FOFとも協議しています。その中で、どういう活動実績だったのか、そして、これからどういうふうに活動を予定されているのか、その中で、必要な人員体制はどの程度のものなのか、そこをしっかり聞き取って、そういうものに見合った支援に見直していきたいと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "九州の自立を考える会への来年度の使用許可の審査",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "私から最後ですけど、9月定例会の決算特別委員会では、九州の自立を考える会についての議論になりまして、知事から、使用許可を出す際の審査が不十分だった旨の答弁をされておりました。来年度の使用許可を出すかどうかに当たっては、これはどのタイミングでどのような基準で審査をすることになるのか、教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "多分、あれは年度末ですね。だから、3月31日までに、4月1日から使用するかどうかの許可を、これは自立の会に限らず、県庁の中にいろんな協会とか連盟とか、いろいろな関連団体が入っているわけです。どこも一緒です。ただ、許可を出すに当たって、自立の会もそうですけど、ちょっと言葉は悪いかもしれませんが、漫然とといいますか、使用申請が出てきて、例年どおりということで、各部局において決裁しておるということではいかんと思いますので、しっかりと、九州の自立を考える会も含め、全ての行政財産の目的外使用許可について、きちんとこれまでの活動実績、今後の活動計画等について提出を求め、それを確認した上で許可を出したいと思います。許可の可否を判断していきたいなと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 23,
        title: "副首都の指定要件への受け止めと今後の準備",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "日経新聞",
            content: "日経新聞です。全く別のトピックですけど、副首都についてお伺いしたいと思います。政府から示された指定要件に福岡も該当しています。改めてその意気込み等、あと指定に向けて足元で進めていらっしゃる準備などがあれば教えてください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "10月30日に定められました政令、非常に具体的な考え方が、指定要件が定められております。国の地方支分部局の立地、ここは我々のところにも18の立地がございますので、クリアしています。それから、人口要件についても、また経済の規模についても、福岡市は167万人の人口を擁し、かつ県内総生産は21兆で、これもクリアいたしています。そして、もう一つの要件、これが統治機構にかかる問題ですが、我々かねてから国に対して、特別区の設置を前提とするようなことはおかしいだろうと、首都機能の代替とか、あるいは多極分散型経済をつくる中で、なぜ急に統治機構の大幅な変革を必要とするようなことを要件とするのか、それはおかしいということを申しておりまして、地域の特性に応じた柔軟な制度設計としてもらいたいと申しておりました。これについて、政令市との連携協約をもってできることになりました。しかも、我々のように複数の政令市がある場合、複数の政令市と連携協約を結ぶことも可であるとされておりまして、これは我々の要望を受け入れていただいたということで、大いに評価をいたしています。こういったことですので、副首都・福岡県に向けて、確実に前進をしたと受け止めております。我々、副首都を目指すところで、先般の知事会、それから九州地域戦略会議でも、私からも御説明したんですが、この福岡は、もちろん災害のリスクが日本海側にあって低い。それと、アジアを考えたときに、成長発展著しいアジアの正面玄関にある。地図を見て、日本の西の端にあるとか、アジアの単なる玄関口とか、そういうことじゃなくて、アジアの真正面の玄関にあって、我々福岡県はアジアの活力を取り込むことができる。このパワーを我々は福岡に取り込む、そして九州に広げ、ひいては日本全体の強靭化と持続的な発展に貢献していく、こういう考えを述べさせていただきました。九州地域戦略会議においても、国に対して、戦略会議として要望をしようということで決議をいただいたところです。今、福岡市、北九州市との連携協約の締結、あるいは推進体制をこれからどうつくっていくか、こういうことについて協議を進めておりますが、まさにこういった点については、これからが非常に重要になってまいりますので、しっかりと取り組みを進めたいなと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 24,
        title: "防災庁の発足による変化",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content: "今月、防災庁が立ち上がりまして、福岡県としても様々な見方があると思います。知事として、防災庁ができたことによって、どういったことが変わって、どういったことにいい部分があるか、教えていただけますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "防災庁は、何か大規模災害等が起こったときにどうするだけではなくて、平時から備える。そして、発災したとき、さらには復旧・復興に至るまで、一貫した災害対応の司令塔で立ち上げられた。こういう司令塔ができたことは、これ非常に心強いものだと思っております。御存じのとおり、我々も今年は幸い大きな災害がございませんでしたけど、毎年のように大雨災害に苦しめられている。こういった中で、災害対応力を強化しなければいけないということで取り組んでおりますので、こういった面からも、国の司令塔ができて、我々もそこと対話をしていけることは、非常に心強いものだと思っています。発足と同日付で、「事前防災徹底のための緊急要請」が行われました。県といたしましても、防災力の強化の総合交付金というものがありますので、こういった国の支援制度を積極的に活用していって、事前防災の取り組みをさらに進めてまいりたいと考えております。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 25,
        title: "大任町のIR構想の進捗状況",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content: "もう一点、また別の質問で。大任町のIR事業について、仮に12月議会で提出する場合は、もう詰めの段階に入っていなければ間に合わないと思うんですが、現在の進捗状況はいかがでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これについては、今、我々から大任町に対しても、大任町としてこのような御提起、御提案をされるに当たって、どのようなデータを調査され、こういう構想をつくられたのか。また、住民の皆さま方はどういうふうに受け止めているのか。あるいは田川市郡の皆さまについてはどうなのだろうか。様々な観点から、大任町にはお問合せをしているという状況でして、まだ、その点について最終的な回答はいただいてない段階です。それと、その議会ですね。国に対して申請をする、議案を上げるとなると。それまでに様々な調査、業者の公正な選定があります。これは国内外の業者を募集して、選定をして。決まったその業者と計画をつくって、それを基に国に申請を上げることになる。それに当たって、議会に議案を出すということになります。この間が、先般も長崎県のお話を少し伺いましたが、長崎においては、途中、知事選等が挟まったというのもあるんでしょうが、数か年要しています。大阪も4年ぐらい。だから、わずか1か月、2か月では、極めて困難であると考えています。いずれにしても、大任町の御回答も踏まえて、我々としても、これから大任の実施可能性については、検討してまいりたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 26,
        title: "今の行革審の審議で県民の疑念を晴らせるか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "先ほどの行革審の関係ですけど、もともと県民の疑念を晴らすために設置された、諮問された行政改革審議会だと思うんですが、今のその審議のままで、知事として、県民の疑念を晴らすことができるとお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "先ほどのお答えの繰り返しになるかもしれませんが、我々として行革審に諮問していること、答申をいただくことに向けて、しっかりと我々の持っておる情報、あるいはこれまでの経緯等、全て明らかにして御説明をし、それを踏まえて、確認をしていただいた上で政策事業の必要性、費用対効果や妥当性、そういったものはどうだったのかについて判断をしていただき、答申をいただきたいと思っております。その中で、県民の皆さまが疑問に感じている点についても明らかになっていくと思いますし、また、明らかにしていかなければいけないと思っています。特に、さっきRKBさんからも御質問があった、四千数百億円については、すごい金額ですよね、正直。だから、四千何百億円がワンヘルスのために計上された予算であるかのように誤解をされているところについては、我々も県民の皆さまに具体的に説明をする責任があると思いますので、これについては、なかなか口頭で、ここで言っても分かりづらいところがあると思います。「改革の地図」において、具体的な資料を添えて、明らかにしてまいりたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 27,
        title: "政治的プロセスの検証について知事が出した指示",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "先ほどの行革審の政治的プロセスの補足ですけど、先ほど知事は藏内さんはじめ、議会による不正な働きかけがなかったか、これを中軸に置くことも、個人的には考えたというニュアンスのことをおっしゃったと思うんです。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "中軸？",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "中軸、つまり検証、藏内さんへの忖度がなかったかとか、それを中心にすることも検討したというか、個人的には最初思ったとおっしゃったと思うんですけど、先ほど。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "それを中心にということではなくて、今も変わらないですが、そういう経緯があったかなかったか、明らかにすべきだということは最初から。今も変わってない。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "そういう問題意識は、はっきり事務方なり、行革審の方。例えば、藏内さんという名前を出して協議まで行ったのか、それともいろいろな行革審の特性も踏まえて、そこまでそれを政治的プロセスに踏み込んでどんどんやっていくとうのは、ちょっと難しいなと思って、自重して、そこまでの協議をしなかったのか。そこはどうなんですか。具体的な、それを協議事項に……。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "難しいなと思って協議をしなかったことはありません。ただ、行革審と具体的な協議は、各担当課長、あるいは部長等でやっていただいていて。私も、そこのところを直接、会長や副会長さんとお話をしたことがないものですから。今回、少しいろんな政治的プロセスという言葉、単語の捉え方で、かなり幅があったり、誤解を招いているとこあると思います。そこは、今事務局を通じて、整理をして、今日、御説明しているようなことであります。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "重ねて、政治的プロセスは、議会の関与がなかったか、これについて明確にできるような議論をしてほしいとか、そういう具体的な指示はされたのかどうか、お尋ねしたいです。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "具体的な議論をというか。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "そういう検証。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そういう経緯は、全て明らかにするようにという指示はしています。",
          },
          {
            speaker: "secretariat",
            speaker_name: "行政マネジメント課",
            content: "指示を受けまして、私、窓口でやっておりますけど、行革審会長、副会長のほう、その点は確認できております。なので、プロセスについては確認すると言われております。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そこを我々もちゃんと説明しないと、おっしゃるようないろんな疑念というか疑問、もやもやしたところが残ってしまうと思いますので、我々に残っている記録、あるいは職員の話も踏まえて、経緯については明確に説明してまいります。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-11-24",
    title: "令和8年11月 知事定例記者会見（11月24日）",
    held_at: "2026-11-24",
    youtube_url: "https://www.youtube.com/watch?v=xUNO1bXf-7M",
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "令和8年度12月補正予算の概要",
        summary:
          "12月1日に召集する県議会に提案する令和8年度12月補正予算の規模は305億3,800万円です。主な内訳は、県民・事業者の光熱費負担軽減支援に21億4,200万円、水田農業・畜産業への緊急支援に6億8,100万円、地域活性化に125億5,100万円、県議会議員選挙に4億400万円、給与改定に123億8,900万円、税制改正対応に23億7,100万円です。財源は国庫支出金のほか、一般財源として繰越金などを計上します。",
        material_url:
          "https://www.pref.fukuoka.lg.jp/uploaded/attachment/304042.pdf",
        detail:
          "■補正予算の規模\n305億3,800万円を計上します。財源は国庫支出金のほか、一般財源として繰越金などを計上しています。\n■主な内訳\n・県民・事業者の光熱費負担軽減支援：21億4,200万円\n・水田農業・畜産業への緊急支援：6億8,100万円\n・地域活性化：125億5,100万円\n・県議会議員選挙：4億400万円\n・給与改定：123億8,900万円\n・税制改正対応：23億7,100万円\n■光熱費の負担軽減\nLPガスを使用する世帯・事業者に対し、販売事業者への値引き原資の補助によりLPガス代の一部を支援します（世帯・事業所当たり補助額900円）。事業者については、中小企業や医療機関等に対して特別高圧の電気代の一部を支援します。\n■水田農業への緊急支援\n今年の米価が下落し、大豆も天候の影響で生育不良となるなど、農家の減収が見込まれる一方、水稲や大豆の種子価格は上昇しています。水田農家が来年も生産を継続できるよう、種子の購入経費を補助します。また、飼料代・農薬代など営農に必要な資金について、無利子融資を実施します。\n■畜産業への緊急支援\n海上運賃の高騰や円安の影響を受けて配合飼料価格の上昇が続き、畜産農家の負担が増加しています。配合飼料の購入費を助成することで、畜産農家の経営継続を支援します。\n■地域活性化（福岡県地域未来基金の設置）\n国の地域未来戦略を推進するため、新たに「福岡県地域未来基金」を設置します。本県は既に半導体、先進モビリティ自動車、宇宙の3分野で地域産業クラスター計画を策定・公表しており、バイオテックと未来型園芸農業の2分野も現在国と協議中で、近日中に説明できる見込みです。基金は県が実施する事業と市町村が実施する事業を1対1の割合で活用し、産業クラスター形成の拡大や地場産業の付加価値向上などに中長期的な視点で取り組むとともに、市町村の意欲的な取組を後押しします。\n■その他\n来年春に行われる県議会議員選挙に要する本年度中の経費、職員の給与改定、税制改正への対応に必要な経費をそれぞれ計上します。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "議会質問に関する12月議会に向けた見直し",
        summary:
          "9月議会で浮き彫りとなった4つの課題（意見交換ルールの曖昧さ、代表質問の答弁骨子提示スケジュールの遅れ、質問日直前の変更・追加、再質問の定義の曖昧さ）を踏まえ、12月議会に向けて見直しを進めます。「判断基準の明確化とサポート体制の構築」「代表質問の答弁作成スケジュールの見直し」「議会質問に係るルール作り」の3つの柱で改善に取り組み、本日の代表者会議で議会に申し入れました。",
        material_url: null,
        detail:
          "■見直しの背景\n9月議会は、約40年という長きにわたって根づいてきた議会・議員に対する過度の配慮や、議案の根回し・答弁のすり合わせといった慣行を改め、県執行部と議会の本来あるべき姿に戻すための第一歩でした。一方で、新しいあり方の中で初めての議会となり、4つの課題が浮き彫りになったと捉えています。\n■4つの課題\n（1）質問・答弁に係る意見交換、質問趣旨・答弁趣旨の確認についてのルールが曖昧で、認識が共有されていなかった。どのような対応が「質問原稿の作成」や「答弁のすり合わせ」の禁止行為に該当するのか戸惑いがあり、口頭で伝えられた質問を執行部側で改めて書面化する事例も見られた。\n（2）代表質問における質問骨子の受領と答弁骨子の会派への提示について、スケジュールに関する統一的なルールがなく、これまでの議会と比べて大幅な遅れが生じ、答弁骨子の提示が当日の質問直前となって会派との意見交換の時間を十分確保できなかった。\n（3）一般質問について、答弁骨子を議員に提示した後、質問日直前の休日中に大幅な質問の変更・追加がなされた事例があり、職員が休日返上で答弁準備に追われ、答弁骨子を議員に十分お返しできなかった。\n（4）再質問の定義（答弁の深掘りか新規質問か）の線引きが曖昧で、執行部側は幅広く想定した答弁を準備することとなり、職員の負担が増加した。\n■柱1：判断基準の明確化とサポート体制の構築\n会派・議員との課題などの意見交換、法制度等の必要な情報提供、事実誤認の指摘、答弁趣旨の説明、互いの意見をぶつけ合う意見交換などは、禁止される「質問原稿の作成」や「答弁のすり合わせ」には当たらないことを改めて明確化し、萎縮せずに意見交換・情報提供を行います。\n判断に迷う場合の相談体制として、各課の課長・課長補佐・係長が迷った場合は速やかに各部の部長・次長に相談、部長・次長で迷う場合は全庁的な相談窓口である総務部次長に相談、それでも迷う場合は副知事・知事に協議する仕組みとし、相談には原則として翌日までに回答します。\n■柱2：代表質問の答弁作成スケジュールの見直し\n会派と執行部の意見交換を十分に行うことを執行部職員に徹底するとともに、会派に対してもお願いします。質問内容の提示を受けた質問趣旨の確認を質問日の5日前までに完了させ、答弁骨子を質問日の2日前までに会派に提示します。従来のような答弁内容のすり合わせは行わず、趣旨の説明や意見交換の時間を確保します。\n■柱3：議会質問に係るルール作り\n・質問内容は、書面やメールなど具体的な形で伝達いただくこと\n・質問趣旨の確認を行った後の質問追加・変更は行わないこと\n・再質問は答弁した内容の深掘りの範囲に限ること\nこの3点について、議会に対しルール化の検討を申し入れました。代表質問のスケジュールとルール作りについては議会の検討にも協力し、必要な資料提供を行います。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 2,
        title: "9月議会を踏まえた議会運営見直しの狙いと検証プロセス",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今の議会進行の関係についていくつかお尋ねいたします。改めて、前回の9月議会について、特に質問の中で、事実として、例えば議事が滞ったとか、いろいろ問題点はあったと思うんですけど、改めて課題点を簡潔にお伺いできればと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "9月議会において、我々の対応において時間を要するという場面もありました。これは先ほどから申し上げていますように、いろいろな県政の課題、問題を議会の場で議論しようとする、このことについての十分な意見交換が行われていなかったと。そういった意見交換をする中で、県議会の場においてのポイントですよね。そこについて、当然、全て議会が気に入る答弁をするわけでもありませんから、そうなると、もう一度問いただしたいという場合もありましょう。そういうことについて、お互い食い違っている部分はどこなのかも確認をする必要があります。こういうことが十分できていなかった。そこに、どこまでやっていいのかというところが、お互い逡巡するということだったと思います。それが基本的な問題じゃないかと思っていました。この点、議会側ともしっかりと、今回、根回しであるとか、あるいはすり合わせとは違う、ちゃんとした意見交換とか、あるいは情報提供とか問題意識の共有、こういったものはちゃんとやるべきなんだということはお互い認識を共有したいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今回、新たな対応を打ち出す上で、もちろん庁内では幹部の方からヒアリングをされたりしたかと思いますが、まず、どういう形で検証されたのか、お伺いしたいのと、検証する上で、議会側からも、どういう問題点があったかというのは聞き取られたのでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content: "先ほどの9月議会の検証につきましては、議会からの質問に対する一連の準備とか答弁作成、その後の対応プロセスを振り返るため、財政課から各部に対しまして、9月議会の課題とか、今後の対応に関する意見を照会しました。各部から課題とか意見を集約しまして、議会の窓口であります総務部で、スケジュール上無理が生じている部分とか、特に負担がかかっている部分をあぶり出すなどの検証を行っています。その結果、浮き彫りになりました課題につきまして、先ほどの4点を集約いたしまして、それに対応する見直し案を作成したものです。議会につきましては、特段聞きはしていないところではございますけどまずは、執行部からご提案させていただきました。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "その検証の上で、例えば他県の事例とか、そういったものは参考にされたりはしたんでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "財政課",
            content: "他県の例は、そこは自治体でやり方が異なりますから、特段、他県の事例は確認していません。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "いろいろやり方が県によっても違う、あるいは政令市さんとかも本会議のやり方とか大分違いますよね。うちは全て基本的に代表・一般質問、知事が行うこととなっていますけど、そうでないところもあるし、大分、やり方が変わると思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "議会に、今回、代表者会議に申入れられたかと思うんですけど、これについて、ある程度、そのまま受け入れてもらえそうなのか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これから議会運営委員会において、これについては検討をされると伺っていますが、我々としては、率直なところを申入れたので、ぜひ前向きに検討いただきたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "一方で、もちろん最低限の意見交換は必要だとは思うんですけど、これまでも2011年ですかね、一旦、こういうすり合わせを廃止するという議会プロジェクトチームが立ち上がって、慣例を見直そうということで、15年前にこういった形で見直しがありました。ただ、その後、また復活してしまった例もあります。今回、お互いに意見交換をする中で、また癒着的な関係が出てしまうおそれもあります。そのあたりはこれまでの感覚とどう違って、今後それとは一線を画しているのか、どういうふうに対応していけるのか、そのあたりをもう一度お伺いしたいと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "こういった業務についても、もし議員さんがその立場を利用して、不当な圧力と捉えられるような働きかけをした場合には、先般の条例に定めました、あの条例に則って、必要があれば対応していくことになると思います。そういったケースでなくても、我々もきちんと複数で、議員さんとの対応をするようにしていますので、職員同士でも、お互いやっていいことと悪いことはきちんと認識した上で対応をしていくことが、現場においては行われていると思います。ともかく、根回し、すり合わせが行われてきたのは、長き、40年にわたってずっと議会と執行部との間の関係の意識、それが上下関係のような意識であり、また、議案等を通すために議会と摩擦を起こさないことが最優先であるという誤った意識、この下で、今お尋ねになったような答弁等のすり合わせとか、そういうことも起こってきたんだと思います。こういったことはやらないんだと、私も明確に県民の皆さまにもお約束をし、また、職員の皆さんにも繰り返し話をしていますので、このことを徹底しているということだと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 3,
        title: "麻生コンクリート工業の水質汚濁防止法違反とJIS不適合コンクリート問題への対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "では、そのほかの件について。麻生グループの麻生コンクリート工業の件について、お伺いします。本件については、先週、福岡県の調べで、水質汚濁防止法が定める届出をせずに、汚水処理方法を変更していたことが判明しました。また、改めてそれについての受け止めと、今回、先日の会見で、公共施設を含めて問題点はないかという点検指示をしているということだったかと思うのですが、この進捗に何か変化があればお伺いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まず、水質汚濁防止法に係る問題、これは11月12日にネット上の報道があったということ、これを担当部局で捉えまして、直ちに翌日、11月13日に水質汚濁防止法に基づく立入検査を行ったところです。過去の排出状況について、麻生コンクリート工業から聴取を行ったところ、同社は場内で発生した水を一部、未処理のまま放流していたと言っていました。現在は生産停止中ですので、立ち入りしたときに放流は行われていませんでしたが、聞き取りの中で、これまで放流をしていたことを認めたわけです。同時に、生産施設、排水口の位置、また、汚水の処理方法などを確認しました。そうしますと、届出内容と実態が合っていないことが判明しました。現在、事業者に対し、未処理の水の放流について報告書の提出を求めるとともに、操業の実態に応じた届出の提出を指導しています。なお、この問題は、水質は大丈夫なのかというところが県民の皆さまの安全のために重要です。放流先の下流にあります宇美川に架かっている塔の本橋という橋がありますが、ここで福岡市は年12回、つまり月1回のペースで水質の測定を行っていまして、現時点では異常は見られないという状態です。もう一点、JIS不適合のコンクリートを使用した問題です。11月10日に麻生コンクリート工業に対し、この当該コンクリートの使用現場、使用部位とか、建築基準法の規制対象部位に使用されていることが確認された場合は、当該コンクリートの品質や安全性について、速やかに報告するよう求めました。今、調査中であるという報告を同社から受けていますが、まだ完了してないということです。引き続き同社に対し、早急に報告をするよう求めてまいります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "百条委員会事務局からの知事宛申入れと執行部の協力",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "今日、百条委員会の事務局が、知事宛てに議会事務局の対応が百条委の調査を妨げているということで、知事の協力体制の強化を求める申入れを提出されたと伺いました。知事の申入れの受け止めをお伺いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "百条委員会の事務局から、私宛てに申入れがありました。そもそも百条委員会は、地方自治法に基づき、議員で構成される特別委員会です。この百条委員会の運営、また事務につきましては、自治法上、議長の命を受けて議会事務局が対応すべきものであります。つまり、議長の指示を受けて、その業務に従事するということですので、知事は法律上、議会事務局に指示する立場にはありません。一方で、議会事務局は、今、海外活動、金銭授受疑惑についても第三者委員会が立ち上がっていますので、この対応もありまして、非常に業務量が増加していると聞いています。私も何度も申し上げていますが、この百条委員会の調査には、誠実に執行部として対応、協力してまいります。こういった事務の遂行につきましても、議会から相談や協議があった場合には、その内容を踏まえ、適切に対応してまいります。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "今、適切というような言葉もありましたが、申入れ書では、事務局からの職員派遣を含む人員増強を求めているようですが、こちらに対して、適切という文脈の中で何かお考えがもしありましたらお願いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そのようなことも含めて、協力をしてまいりたいと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "まだ、具体的には検討中ということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。いろんなやり方がありますし、1つは、これは議会で御判断されることだとは思いますが、金銭授受疑惑についての第三者委員会の事務局もしています。百条委員会の事務局も議会事務局がやるとなると、第三者委員会と百条委員会との間の情報管理が、その同じ事務局がやるということで守られるのかということ。この点については、議会において十分、そこは整理された上で、あるいは第三者委員会の御意見を踏まえて、判断されるほうがいいかなと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "麻生コンクリート工業のJIS不適合コンクリート調査範囲",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "先ほどの麻生コンクリートの関係で、細かい点で確認です。国の委員会の答弁を聞いていると、調査範囲が決まっていないという答弁があったんですが、県のほうでは、どの範囲を調査されるか、麻生グループから何か報告は受けていますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "建築指導課",
            content: "報告をしているとおり、今のところ、麻生コンクリート工業が出荷したものに対して調査すると報告を受けています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "それは、全部調査をされるという理解でよろしいでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "建築指導課",
            content: "不適合が2つありまして、種類の異なるセメントを混合し、製造・出荷したものと、配合計画書よりもセメントや水を多く、または少なく配合し、製造・出荷したもの、この2つの点について調査すると聞いています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "その出荷された、使われた建物は、全部調査をされると県は報告を受けているということでよろしいですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "建築指導課",
            content: "今のところ、そういうことです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "百条委員会の予算増額（500万円から1,200万円）への対応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "もう一点、百条ですが、先日、500万円から1,200万円に金額を上げるという申入れがたしかあったと思いますけど、知事として、この受け止めと、予算が増えることになると思うんですけど、もし認める場合は、どのような予算を流用するといいますか、お考えをお聞かせください。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これは、議会が、今回、百条委員会を通じて、議会としての調査権を行使する。この上で必要な予算であるとして議会において議決されれば、我々としては、しっかりとこの予算を確保していく責任がある。対応としては、既定予算の流用、あるいは、それが不足する場合には、予備費の活用も考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "現状、1,200万円だったときに、既定予算の流用で対応できるような状況でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "財政課に確認しないといけませんが、1,200万円であれば、現在の執行状況を見ると、既定予算の流用で対応できるのではないかと。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "大任町のIR構想に対する県の対応と事業性検証の難しさ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "TVQ",
            content: "大任町のIRの件で、以前、町側からの問合せを待っているというお話しをされていましたが、あれから何か進捗などありましたか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "先般、申し上げましたように、大任町に我々からいろんな質問事項を出していました。先週の木曜日、19日に、大任町からの回答を受理しまして、その内容を確認しました。この質問が、大任町からIRの事業の要請を受けて、具体的な内容とか、あるいは実現可能性を確認する必要があったわけですが、今回の回答書を見ますと、IR施設を整備した場合に、経済波及効果、あるいは税収への効果、こういった試算については、外部専門家等による検証は行われていないことが分かりました。また、民間の事業者との直接の接触もないということでした。民間事業者の参画、あるいは資金調達について、具体的な見通しは、今回の回答書においては示されていない状況です。また、施設の候補地についてもお尋ねしましたが、未確定との回答でした。IRの認定申請には、県が事業の実現可能性や社会的な影響などを十分検討して、責任を持って実施方針を確定しなければなりません。この実施方針は、単なる誘致の意思表明ではありません。整備する区域の位置、あるいは規模、施設の内容、事業者に求める要件や事業者の選定方法、そして、事業の確実な実施を確保するための方策、こういった様々なことを定めるものが実施方針でして、その後に事業者を公募・選定しますが、その基礎ともなる重要なものです。従いまして、実施方針の策定に当たっては、まずはマーケット、市場の需要を調べる必要がある。そして、事業として成立する可能性があるのかを確認する必要がある。それから、候補地の立地条件は適切であるのか、こういった点も確認する必要があります。さらに、交通アクセス、様々な公共インフラの整備とか、県と民間事業者等の役割や費用負担、ギャンブル依存症などの社会的影響への対策についても、関係機関と協議しながら検討を進める必要があります。こういった検討のうち、事業性に関わる客観的な検証について、外部の専門機関にお尋ねをしましたところ、簡易な調査であっても3か月程度の期間を要するという見解を示されました。このように、実施方針の策定に向けた検討だけでも相当期間を要するものですが、今回の大任町からの回答内容を踏まえますと、現時点では、その検討の基礎となる情報が十分に整っているかという点に疑念があります。なかなか、直ちに実施方針の策定に着手できる状況ではないのではないかと懸念しています。さらにまた、実施方針を策定した後も、民間事業者の公募・選定、そして、選定した事業者の方と協働で区域整備計画を作成しなければいけません。そして、関係機関との協議や住民の皆さま方の意見を反映すること、そういったことを踏まえて県議会の議決を受けてということになります。実際、大阪府・市、長崎県でも、実施方針の策定に向けた検討をスタートしてから国に申請するまでだけでも、約2年を要している状況です。永原大任町長が、人口減少が進む田川地域を何とか浮揚させたい。将来に対する強い危機感と地域振興に向けての意欲、こういう思いは私としても十分に理解をしています。大事なことだと思っています。ただ、IRは、大規模な事業でして、大任町にお住まいの方のみならず、広範囲にわたって様々な社会的な影響が生じるような大きな事業ですので、その実現可能性や課題への対応を十分に確認しないまま、国への申請に向けた手続を進めることは、適切ではないと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今の質問ですが、今の趣旨は、大任町側には伝達されてるんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今、御質問に対して、我々としての見解を明らかにして、大任町から19日に回答いただきましたので、まだこういったことについて、県の考えをお伝えするということはしていません。これは今からも、まさにおっしゃるように、大任町からも回答はいただいたわけですから、こういった課題については、具体的に、早急にお伝えすべきですね。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今のお話だと、県の手続としては、今のところ進めようがなくて、外部の専門家の検証とか、そういったことは大任町の責任である程度進めて、進めたいならば、また県に要望するなり、そういったステップなんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "いや、別に大任町の責任でそういうことをやってくれと申してるわけではありません。大任町が、そのような御意向があるということでありますから、県として、これは、調査・検討はしていかなければいけないと思います。ただ、本格的にやるとなると、かなり大きな予算も必要となります。我々のほうで、可能な範囲でのいろんな調査、下ごしらえをした上で、議会にも調査費をお諮りするという段階も来ると思っています。なお先の調査をやるとすればですね。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今おっしゃったように、大任町から要望があって、大任町の要望に沿う形で、広い検討も、県としてはまず下ごしらえとしてやって、ある程度それがまとまって、予算化の担保ができた場合は、次の12月ではなくて、その次の議会とかも含めて考えうるということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。これは、外部専門家の調査というのは。",
          },
          {
            speaker: "secretariat",
            speaker_name: "企画総務課",
            content: "外部専門家による事業性の調査の実施についてです。先ほど、知事から申し上げましたとおり、IR構想の事業性を判断するためには、需要や事業採算性、民間事業者の参画可能性などについて、客観的な検証を行う必要があると考えています。県としても、外部専門機関による調査についての検討、専門機関へのヒアリングも行ってまいりましたけど、ただ、今回の大任町の構想につきましては、先ほど申し上げた事業性の検証以前に、候補地の確定、事業計画の具体化を初めといたしまして、実施方針の策定に向けて整理すべき事項が数多く残されていると考えています。仮に、調査によって事業性に一定の合理性が認められたとしても、その後の実施方針の策定や民間事業者の公募・選定、地域整備計画の策定など、必要な法的手続を経なければならないと考えています。こうした手続やギャンブル依存症対策等の解決すべき諸問題、国への認定申請までに残された期間を踏まえますと、調査の結果がどうかということに関わらず、今回の国への申請期限までに必要な準備を整え、大任町からの要請に応えることは、極めて難しいのではないかと考えているところです。ということですので、今のこの時点で、外部の専門家による調査に、県の予算であったり、人員を投入することについては、なかなか県民の皆さまの御理解を得るのは難しいのではないかと考えているところです。以上です。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "県としては、現実的には難しいということですかね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "我々から、大任町とも、今回の回答書をベースとして、いろんな協議、確認をまずは行っていきたい。そこをやらないと、あまり今回の回答が、基礎がよく分からないところがありますので、そこをお互い事務局同士、まずは確認して。そのことが重要。その上で、次のステップに行けるのかどうかを判断していく。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "大任町IR構想の検討継続と申請期限までの判断時期",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "今のIRの件ですけど、そうすると、県としての検討は継続中なのか、今の段階では、そもそも検討をするような素地が整っていないので、検討する段階にないということなのか、そこはどちらになりますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "県としての検討は継続してまいります。我々の担当課に、体制も整えています。そこは、大任町の御意向がありますから、それをしっかりと受け止めさせていただいて、検討は進めます。ただ、そこは、まず具体的な基礎となる情報といいますか、そこを押さえていかないといけないと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "あくまで判断するのは、大任町ではなくて県かと思いますけど。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "になりますね。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "県としては、いつまでに判断したい。遅くてもいつまでに判断しなければならないと考えていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "国の今回の募集の期限が来年の11月5日ですので、それから逆算して考えていかないといけないと思います。これから大任町と詰めていきますけど、その上で、先ほど課長が説明して、私も説明したように、今からいろいろなステップを踏んでいかなければいけない手続があると思います。事業者の公募・選定だけでもかなりの時間を要しますし、こういったことを考えたときに、現実問題として、11月初旬の締切り期限までに議会の議決を得て、申請することができるかということについては、かなり厳しいと言わざるを得ないところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "逆に言えば、計画の内容が適切か、適切でないかを置いておいても、今の状況だと、期限までに提出するのが難しいと県が判断すれば、その時点で、それが県として手を挙げない理由の1つにはなるということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まだ、そこまで判断をすべきではないと思っています。今の段階としては、大任町から返していただいた回答について、我々も誠意を持って検討させていただき、協議をしていきたい、確認をしていきたいと思っています。その上で、さらに詰めていく事項も確定させて、それがどういう形で具体化できるのか。これも、大任町が今得てある情報というものをさらに我々も確認していく必要があると思います。そういうことをした上で、さらにどういう調査が必要であって、そういうことに対して、11月という期限もありますし、そういうものもにらみながら、県民の皆さまの御理解をいただいて、本当に調査費を投入して進めていくべきかどうかについては、判断をしていかなければならないと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "12月議会への期待",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "別件ですけど、先ほど、9月議会があるべき議会に戻すための第一歩だったというお言葉がありました。あえてふわっとした質問をしますけど、12月議会はどのような議会になればいいと思いますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "先ほど申入れのときの、議会の皆さまにも申し上げたんですが、県民の皆さまにとって、より建設的な議論をして、そして県政を前に進めていく、このような場になることを願っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "議会運営見直しの12月議会からの適用と議会側との調整",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "議会の見直しの関係で、当たり前の質問で恐縮なんですけど、執行部としては、12月議会の代表質問等々から、一応、目指したいという理解でよろしいんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうです。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "議会側から了解を得られないというケースは想定されていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今後の議会運営委員会等の議論も見る必要がありますが、中身について、今日の代表者会議でも5日、2日というところについては、若干幅を持ってという御意見もありました。そこは我々も理解できます。そういうことはあっても、大筋においては御理解いただけるんじゃないかと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "意地悪な質問で恐縮ですけど、この件に関して、議会側と事前に何かお話をされたりということはないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "特に、我々からはありません。ただ、総務部長から議長、副議長に対しては、代表者会議に諮るわけですから、当然、ご説明はしました。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "県議選・知事選への電子投票導入条例の狙いと期待",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "議案の関係にまた戻ってしまうんですけど、今回、県議選と知事選に電子投票を導入するための条例案が出されています。これに関して、知事が電子投票を導入することに対する期待と、市町村にどんな対応を求めたいかを伺えればと思います。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "既に、うちの県は御存じのように、この間も町長選があっていますから、電子投票を導入されている町があります。そういった町が、来年の春の統一地方選の県議会議員選挙において、結局、県が条例がなければ電子投票ができないんです。現実に今回やって、特に、昔は可児ショックとかいうのもありましたが、いろいろなシステムや機材の改良、見直し等によって、円滑に町の選挙においても行われていますので、そういう積極的な取組をされている自治体が電子投票できるように、我々としては、今回、条例を提案いたしました。電子投票になると、よく記事でもありましたが、「まんじゅうや」と書いたのが有効か無効かとか、要するに判別しにくい票があったり、名字が同じ方がいたり、有権者も特に意図はなくても名字だけ書いてしまったとか、いろんなこともあると思うので、有権者の皆さまの意思が反映されずに無効になってしまうケースも今まであったと思います。そういう無効票をなくすという意味では、この電子投票は大きな効果があると思います。さらに加えて、開票事務も非常に迅速化、また、それに伴う経費の節減、こういった効果も期待できますので、私としては電子投票について、各自治体においてさらに議論を進めていただいて、今回、我々の条例を県議会で通していただければ、それも活用して生かしていただければなと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "麻生コンクリート工業への追加調査の可能性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "もう一点、麻生コンクリートの関係です。先ほど、報告を求めるということだったんですが、記録の改ざんであったり、違法な、法律に定められた届出をしなかったり、そういった企業に対して、報告だけではなかなか事実が明らかにできない部分もあると思うんですが、県として報告を求める以外の対応、プラスの調査であったり、何か考えられるようなことはありますでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "水・大気環境課",
            content: "まずは報告を取り、中身を我々で精査し、必要があればさらなる調査、あと立入調査も必要であればやっていって、必要な指導をやっていきたいと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "まずは報告を見てから、対応を検討するということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "大任町IR構想に対する県の現時点でのスタンス",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "話が戻って恐縮ですが、IRのことで、要するに、ネガティブな状況ではあるので、あとは行政コストも考えると、決断の問題かなという気はしたんですけど、今、何を待っている状態ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "先週までは、まずは大任町の回答を待っていたんです。それで回答がありました。ただ、大任町の事務局では、直接、事業者さんと接触して意見を聞いたり、あるいは専門家の方に検証をしてもらったりということはやっていないということですので。ただ、かなり具体的な数字等も示されていますから、県としてはもう一度、さらに大任町にその内容について確認していくことは必要だと思います。永原町長の地域振興に対する熱い思いがあり、また、町民の皆さまも大任町、そして田川地域の浮揚について期待を持っていらっしゃると思います。こういったことも、我々はしっかりと受け止めなければいけないと思っています。ネガティブなというお話がありましたけど、頭から排除するという気はありません。慎重に大任町ともこれからも確認・協議を続け、その上で、我々としての判断をしてまいりたいと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "そうすると、大任町にさらにどういうお考えなのか問い合わせる、あるいは何か回答を求める、そういう趣旨ですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね、それはやっていかなければ。文章の回答をいただいただけですから、我々としても、さらにお尋ねすべきところがあります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "大任町IR構想に対する県の検討内容と予算措置",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "また重ねてIRの件で恐縮ですけど、現時点では、事務方もおっしゃったように、実施に向けた計画を策定する段階までは、かなり難しいんじゃないかという認識を示されて、とはいえ、県としても検討は継続するとおっしゃいました。検討の内容は、大任町の回答の確認とか、詳細を確認することにとどまるのか、それとも、例えば庁内で社会的な影響、対策が必要、社会的な影響がどれぐらいあるのかとか、もう少し踏み込んだものまでやるのか。ただ、多分、それに踏み込むには恐らく予算措置が必要になるかなと。例えば民間に委託するなり、その検討という具体的な中身が、イメージが湧かなくて。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まずは、今回、大任町にお尋ねしましたような、町長がよく経済波及効果とか税収が増えるとおっしゃっています。その根拠、基礎となるような数値、あるいはその根拠について、さらに大任町に確認をする必要があると思っています。それをまずやるべきかと思います。私としても、もしIRをさらに考えていかなければ、ギャンブル依存症の問題、あるいは治安の問題等があります。本格的に実施方針等を定める、あるいは県民の皆さまの意見を問うていくことであれば、担当部局も入れたプロジェクトチーム、まずは少なくとも庁内のプロジェクトチームの組成は必要になると思います。まだ、そこまではいっていない。まずは、今、大任町の御提案について、その基礎を確認させていただきたい。その上で、11月5日という国の最後の期限がありますから。そこから見て、現実的に実施方針を策定し、事業者を公募・選定し、その事業者の方と計画を策定し、そして議会に諮る。簡単に言っても、それぐらいの道筋があるんです。その間にパブコメも必要でしょう、いろんな御意見もあろうかと思います。そういうものも受け止めつつ、そういう計画、国に申請する条件が整うのか、そういうことは、今日から数えても1年を切っているわけです。その中でできるかどうかというのは判断していかないといけない。町長はじめ、地域の皆さまの地域浮揚に対する思いも、しっかり受け止めなければいけないと思っています。まずは、せっかく御提案があっていますから、我々として、しっかり大任町との対話はさせていただきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "福岡市長選の再選挙と県行政・副首都構想への影響",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "福岡市長選が、いずれの候補者も法定得票数に届かず再選挙となりましたけど、確認を込めて、県行政への影響だとか、特に副首都などは一緒に進めていく立場だと思うんですけど、何か懸念されていることはありますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "ああいう結果になったのは、報道ではあり得るという報道があっていましたが、本当にそういう結果になったので、私としても少し驚きました。ただ、選挙は民主主義の根幹であり、また、福岡市という大きなまちのトップを選ぶ重要な選挙ですから、市民の皆さま方がいろんなことを考え、投票された結果がこういうことだったと受け止めています。もちろん、副首都の実現に向けた取組等もありますので、今後、市民の皆さまが熟慮された上で、どのような判断をされるか、私がどうこう申すべきことではありませんが、新しいリーダーが決まった場合には様々に、副首都だけではありません、県と政令市、力を合わせてこそ大きなパワーが発揮できる。福岡県、福岡市はもとより福岡市の元気を県内全域に波及させていかなければいけません。あとは福岡市も、県内各地域から支えていく面もあります。こういった意味で、県と政令市との連携、協力は不可欠だと思っていますので、そういう姿勢で、もし新しいリーダーが選ばれた場合には、まずはしっかりとお話をしていきたいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "手続的に遅れるとか、そういうことは、特に生じないということでよろしいですか。職務代理者がいるので、結局、何かができないとか、そういうことは特にないということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "現段階で、具体的な支障があるものはないと思っています。副首都についても、既に協議体を立ち上げていますので、そこで実務的な、特に連携協約ですよね。連携協約についても具体的な課題の洗い出し、協力内容についての整理は既に進めていますので、そこは着実に進めています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "大任町IR構想をめぐる知事から町長への直接の働きかけ",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "IRに関して、事務方で今、やり取りしてると思いますが、知事から町長に直接、知事の今のお考えとか御意見について、何かやり取りされたりはしているのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "特にしていません。まずしっかりと、これは本当にしっかりした事業計画、あるいは資金調達計画、また、様々な社会的影響への対策をしっかりやっていかなければいけない話ですから。思いだけで、なかなか進められるものでもないと思っています。町長の思いはしっかりと受け止めさせていただきますけど、県としては、もし進めるのであれば、責任ある実施方針を策定して、進めていかなければいけません。そのために、まずは基礎をきちっと確認していきたいと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "代表者会議の開会遅延に対する知事の受け止め",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "もう一点、県議会に関することで、今日も代表者会議の開会が遅れて、知事、大分お待ちになる時間があったんじゃないかと思うのですが、私からすると、知事が、県のトップがああいった形で待たされるのは、少し異例の事態なのかなと思うんですが、知事はどのように受け止められていますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "予定開会時間がそもそも少し遅れました。遅れた上での開会見込み時間を伝えられましたので、私も控室で待っていましたが、なかなか時間がかなり長引いたということで、非公式の代表者会議における議論が様々なされたんだと思います。重要なことですから、時間で制約をすることはあってはならないと思いますが、できる限りスケジュールを我々にこまめに伝えていただくと、私もそれに合わせて行動したいと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "特に公務に影響したりは、今日はされなかったのでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。今日は、代表者会議予定時間の前に行事が終わっていましたので、あの時間帯は特にありませんでした。確かにおっしゃるように、割とほかのいろんな会議とか、あるいは行事が入る場合もありますので、その点は議会側とも連絡を取りながら、支障のないようにしていきたいと思います。",
          },
        ],
      },
    ],
  },
  {
    slug: "2026-12-23",
    title: "令和8年12月 知事定例記者会見",
    held_at: "2026-12-23",
    youtube_url: "https://www.youtube.com/watch?v=eI8Scva94DI",
    status: "published",
    items: [
      {
        item_type: "announcement",
        order_index: 0,
        title: "今年1年を振り返って",
        summary:
          "今年最後の定例会見として、服部知事が令和8年の県政を振り返りました。冒頭、海外活動のあり方、県議会と執行部・職員との関係、ワンヘルス施策の妥当性、議長副議長の金銭授受疑惑など、県政への信頼を損なう事態が相次いだことを深く反省し、第三者委員会・行政改革審議会・県議会の百条委員会による調査検証に執行部として誠実に協力していくと表明しました。その上で、4月1日の本庁組織再編（57年ぶりの11部体制化）、副首都福岡県の実現、中東情勢による燃料費高騰対策、4つの予算の柱に沿った子育て支援・産業振興・まちづくり・環境対策などの1年の取り組みを紹介しました。",
        material_url: null,
        detail:
          "■信頼回復に向けた決意\n海外活動のあり方や県議会と県執行部・職員との関係、ワンヘルス施策の妥当性、議長・副議長選任における金銭授受疑惑など、今年は県政に対する信頼を損なう事態が相次いだ。知事としてもっと早く踏み込んで変えるべきであったと深く反省している。変えるべきものは今変えるとし、第三者委員会・行政改革審議会・県議会の百条委員会で行われている調査検証に執行部として誠実に協力する。知事自身の責任についても、その結果を踏まえて判断し県民に説明する。\n■本庁組織の大幅な再編\n4月1日に10部体制を11部体制に見直す57年ぶりの再編を実施。新たに政策企画部などの4部を新設したほか、地域公共交通や空港政策を担う「空港交通政策局」、芸術振興と人材育成の「文化局」、県経済の根幹である中小企業を支える「中小企業振興局」の3局を新設した。\n■副首都福岡県の実現\n10月に「副首都推進室」を設置し、福岡市・北九州市と連携して藤井担当大臣に要望。九州各県の知事や経済界と連携し国への要望活動も行った。副首都法の政令で示された指定要件を福岡県はいずれも満たす状況にあり、特別区の設置を前提とせず地域特性に応じた柔軟な制度設計とすることも盛り込まれた。\n■中東情勢不安定化による燃料費高騰等対策\n3月に中小企業向け特別相談窓口を設置、4・6月に国関係機関との連絡会議を開催、7月に中東情勢対応の緊急つなぎ融資制度を創設。LPガス・特別高圧電気料金の負担軽減策も実施し、12月定例県議会で補正予算も可決された。\n■予算の柱：人を育てる、全ての人の活動・活躍を支援する\n18歳以下の子ども1人当たり一律1万円の「物価高対応福岡県子育て応援金」を6月から申請不要のプッシュ型で支給。保育人材確保のため地域限定保育士試験を全国初の実施地として認定を受け、7月に48名が合格した。4月には県立特別支援学校2校（むなかた・福岡つくし）を開校し、むなかたは全国初めて国立大学（福岡教育大学）の敷地内に設置した。9月からは県内公立小中学校等の学校給食に博多和牛と福岡有明のりを提供した。\n■予算の柱：産業を育て、県経済を強くする\n国の戦略産業クラスター計画に県が提案した北九州市響灘東地区の洋上風力クラスター計画が盛り込まれた。半導体・先進モビリティ・宇宙・バイオ・未来型園芸農業の5分野で地域産業クラスター計画を策定。11月にはJAXAと全国初の地域宇宙産業エコシステム形成に関するパートナーシップ協定を締結し、天神ビジネスセンター2に支援拠点「F★SBAL」を開設した。5月には国と共同運営する全国唯一の「中小企業稼ぐ力応援センター」を開設し、久留米絣のオープンファクトリー整備も進めた。\n■予算の柱：人を惹きつける元気なまちをつくる\n令和6年12月設置の法定協議会で、3月に平成筑豊鉄道の路線バスへの転換方針が決定。「頑張ろう熊本マイナビツール・ド・九州2026」を九州6県（過去最大）で開催し、佐賀と共同で波戸岬から天神までのコースを設定、大きな盛り上がりとなった。5月に新県立美術館を着工（令和11年度開館予定）、文化芸術振興基金を活用して7月に東京バレエ団による「福岡バレエまつり」を開催、10月には大濠公園能楽堂の開館40周年記念公演を行った。\n■予算の柱：健康な環境と、安全・安心なくらしを守る\n9月27日から11月1日まで「1万人のクリーンアップ大作戦」を実施、4万人超が参加し50トン以上のごみを回収。フィルム型ペロブスカイト太陽電池を福岡魁誠高校など県立高校6校の体育館屋根に設置した。平成30年7月豪雨で被災した金丸川・池町川流域では今年6月に地下放水路・排水機場・地下調節池の運用を開始、同月末の同程度の豪雨で浸水戸数0の効果を発揮した。7月の令和8年熊本地震では宇土市などへの支援を継続し、WOTAの水循環型シャワーを現地で活用した。昨日、2月以来の渇水対策本部も解散できた。海ノ中道大橋事故から20年の節目として、8月25日の九州一斉特別取り締まりなど飲酒運転撲滅の取り組みを継続した。\n■結び\n来年こそは県政への信頼を取り戻し、同時に福岡県の新たな未来を切り開くためのチャレンジを推し進める年にしたい。職員と一丸となって、一歩一歩改革を進め前進していく覚悟。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 1,
        title: "卵子凍結に係る国のモデル事業の呼びかけ",
        summary:
          "12月8日から開始された国のモデル事業「卵子凍結に関する助成」は、事業実施期間が非常に短いため、今年度に助成を受けるには、オンライン講習会の受講、指定医療機関の受診、卵子凍結等をすべて行い、県への助成金申請までを2月末までに完了する必要があります。知事は、タイトなスケジュールであることを県民に改めて注意喚起するとともに、活用を考えている方は早期にオンライン講習会を受講するよう呼びかけました。詳細は専用サイトとコールセンターで案内しており、報道機関にも周知への協力を求めました。",
        material_url: null,
        detail:
          "■呼びかけの趣旨\n記者クラブには12月8日から国のモデル事業開始を提供資料で説明してきたが、そもそも国のモデル事業の開始が遅く、今年度の残り期間がわずかとなっている。事業実施期間が大変短くなっているため、改めて県民に注意してほしい点を知らせる。\n■今年度に助成を受けるための条件（すべて2月末までに完了）\n1．ご自身でオンライン講習会を受講すること\n2．指定医療機関を受診すること\n3．卵子凍結等を受けること\n4．県に対して助成金の申請をすること\n■案内窓口\n詳細は専用サイトを開設しており、コールセンターでも案内を行っている。活用を考えている方には、まずはオンライン講習会を早期に受講してほしい。報道機関にも先般配布した資料を参考に、呼びかけへの協力を求める。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 2,
        title: "部課長会による政治資金パーティー券購入補助問題の新たな確認結果",
        summary:
          "部課長会と政治資金パーティー券の購入をめぐる問題について、服部知事が福祉労働部長を務めていた平成22・23年度の部課長会積立金の出納に関する電子データが見つかったため、速やかに県民に明らかにするとして公表しました。部課長会は県職員でつくる任意の親睦団体で公費は入っていませんが、記録からは平成22年度の議長・副議長就任祝賀会および県議1名の政経セミナーの3件で、1回あたり知事を含む5人が出席し1人1万円ずつ合計5万円を積立金から補助していたことが分かりました。知事は、政治的中立性・政治資金規正法上の問題・議会のチェック機能への影響という3つの観点から問題があるとし、現在の第三者委員会調査に全面的に協力する考えを示しました。",
        material_url: null,
        detail:
          "■部課長会とは\n県庁の公式な組織ではなく、県職員でつくる任意の親睦団体。県庁全体で1つではなく部ごとに設けられ、それぞれの規約に基づいて運営されてきた。会員から給与天引きで集めた会費を積み立て、レクリエーション・懇親会・冠婚葬祭などの費用に充てる。会員負担の会費で運営されており、公費（税金）は投入されていない。\n■今回見つかった記録（平成22年度・23年度の福祉労働部）\n県議会の議長・副議長就任祝賀会には当時から県の幹部職員が出席することが慣例となっていた。福祉こども政策部の調査で、15年前に知事が福祉労働部長を務めていた頃の部課長会積立金の出納について、当時の庶務担当者が記録した電子データが見つかった。\n■平成22年度の内訳\n議長・副議長の就任祝賀会および県議1人の政経セミナー、合わせて3件。1回の催しにつき知事を含む5人が出席（22年度副議長祝賀会は当時の服部福祉労働部長1人のみ出席）し、たぶん2万円であったパーティー券代に対してそれぞれ1万円ずつ、合わせて5万円を部課長会の積立金から補助していた。知事個人としてはこの3件で合わせて3万円を自ら負担し、同額の補助を受けていたものとみられる。\n■平成23年度\n議長就任祝賀会についても金額は明確ではないが補助が行われていた。知事は平成23年度の後半に副知事に任命されて部長を離任し、部課長会からは退会した。\n■知事が整理する3つの問題\n1．政治的中立性が求められる県の職員が特定の政治団体等を支援する目的で資金集めに関わっていなかったか（地方公務員法）\n2．職務上の地位を利用して職員にパーティー券購入を求めたり、議員から職員に対してそうした行為を強要することがなかったか（政治資金規正法）\n3．県議会のチェック機能に影響を及ぼすようなことはなかったか（議会と県執行部との関係）\n■今後\n県が設置した第三者委員会で調査検証が進められており、新たな資料や情報が見つかれば速やかに第三者委員会に提供し、調査に全面的に協力していく。",
        turns: [],
      },
      {
        item_type: "announcement",
        order_index: 3,
        title: "ＦＯＦ事務所借り上げ物件の解約と今後の支援見直し",
        summary:
          "アジア獣医師会ワンヘルス福岡事務所（ＦＯＦ）の現在の借り上げ物件（アクロス福岡13階）について、来年6月の賃貸契約満了をもって更新せず解約することとし、今月末までに賃貸人の第一グループおよび入居者のＦＯＦと県獣医師会に通知を発出します。決算特別委員会や12月議会、11月25日の行政改革審議会でも支援見直しの方向性が示されており、担当のワンヘルス総合推進課はＦＯＦと5回にわたって活動実績・今後の活動予定・人員体制・アジア獣医師会連合との協議の進め方について意見交換してきました。現在の5人体制から大幅な増員予定がないとの報告を踏まえ、福岡市や九州経済連合会など誘致団体にも意見照会したところ異議はなく、解約を決定しました。今後の支援規模は縮小の方向で、行革審の審議とＦＯＦからの聞き取りを踏まえて慎重に検討します。",
        material_url: null,
        detail:
          "■解約通知の内容\nＦＯＦの現在の借り上げ物件（アクロス福岡13階）について、来年6月の賃貸契約満了をもって更新せず解約することとし、今月末までに通知を発出する。賃貸人は株式会社第一グループ、入居者はＦＯＦと県獣医師会で、両者に通知する。\n■これまでの経緯\n先の決算特別委員会および12月議会で、ＦＯＦの活動状況や今後の見込みを踏まえ活動実態に見合った支援に見直す方針を説明してきた。11月25日の行政改革審議会からも事務所借り上げ代等の支援について縮小の方向性が示された。\n■ＦＯＦとの協議\nワンヘルス総合推進課はこれまで5回ＦＯＦと意見交換を行い、過去3年間の活動実績、今後の事務所規模感を把握する上での活動予定、人員体制、アジア獣医師会連合との協議の進め方について確認を進めた。ＦＯＦでは今後の人員体制が検討されているが、現在の5人体制から大幅に増員される予定はないとの報告を受けている。\n■誘致団体への意見照会\n行革審の審議と並行して、県とともに誘致を行った福岡市や九州経済連合会など関係団体に、ＦＯＦへの事務所借り上げ代等の支援に関する意見照会を行ったが、県としての方針に対する異議は寄せられなかった。\n■今後の支援\n現段階で確定的なことは言えないが、県の支援規模については縮小の方向で考えている。行革審や誘致団体の意見を参考に、ＦＯＦとしてどのような活動を行っていくのかしっかり聞き取りを行った上で、今後の支援について慎重に検討していく。",
        turns: [],
      },
      {
        item_type: "qa",
        order_index: 4,
        title: "部課長会による政治資金パーティー券の購入と補助の経緯",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "発表事項のことで、何点かお伺いします。部課長会のことでお伺いします。平成22年度のときなどに、知事自身も就任祝賀会に参加されていたということですが、こういうパー券の案内は、どなたから受けたという御記憶はないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "近年改められましたが、当時は案内状をまとめて各部の主管課等に議会から持ってきて、その取りまとめを依頼されるという形で行われていたと思います。それは、やはりおかしいということで、近年は職員個人に議員の皆さんが手分けをして、若い議員の皆さんとかが案内を持ってくる形になっていますが、当時は、案内状そのものは主管課に届けられて、そこで処理をされていると記憶しています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "当時はとおっしゃっているのは、平成22、23年。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね、その頃。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "その前からそういう運用があったという御記憶はないですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "慣例的に、当時そういうふうに行われていたと、それ以前からと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "就任祝賀会の出席は慣例だったという御発言もありましたから、知事御自身は何年頃から、実際、何回ぐらい御参加されましたでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "正確に、今、記憶していませんが、今分かる限りでは、福祉労働部長のときには出ておったということでございます。それ以前の総務部に在籍をしておったときに何回出ておったかというのは、正確にお答えするほど覚えていません。ただ、全部の会合かどうか分かりませんが、出席をしていたということはあると思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "知事御自身は、部課長会から補助が出てるということは、出納の方から御指摘があるまで、全く御認識がなかったということでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "認識がないというか、以前の会見で、議長の祝賀会に部長として出席をしたこと、また、私自身も会費を支払ったように記憶していることはお話ししています。当時、具体的にいくら支払ったのか、あるいは部課長会の積立金から補助があったのかといった詳細については覚えていないと申し上げており、また、今現在も具体的にどういう形でというのも覚えていません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 5,
        title: "ＦＯＦへの職員派遣の必要性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "FOFの件で1点お伺いします。職員の派遣についての検討はどのようにされる予定でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これにつきまして、先般の行革審においても、非常に厳しい御意見をいただいておるところです。12月25日の次回審議会においても、引き続きこの件、審議が行われますので、こういった御審議の状況を踏まえて、判断をしてまいりたいと思います。職員派遣、研修派遣としていますが、この必要性は、私としては必要ないのではないかと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "それは、なぜそのように思われるんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今まで、様々にワンヘルスの国際フォーラム等の運営について、FOFで行い、そういった取り組みの中で、色々な専門家の方とか海外の団体、いろんな者との人脈形成、そういったものを、調整を学んでくることがありましたが、国際フォーラムについては、今後継続するとしても、県で事務局を直接行うと改めましたので、そういった意味からも、研修として学ぶべきものといいますか、そういったものは、従前よりもかなり少なくなっておると判断してるからでございます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 6,
        title: "ＦＯＦ事務所を解約する理由と新しい事務所",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "理解が悪かったのかもしれないですけど、結局、このFOFですが、更新をしない理由を、もう一回、改めて説明いただいてよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そもそも、我々、誘致に当たり、アジア獣医師会連合等とも協議をしてまいりまして、誘致団体の皆さんともお話しして、国連ハビタットの福岡本部の支援を参考にしながら、それを踏まえながら、この支援を行ってまいりました。ただ、それの支援に当たっては、大体、職員体制が5名から10名程度とお伺いをしていました。しかし、現在の体制を見ますと、5名を超えることはなく、また、今後についても、それ以上の体制が組まれるとは思えない状況にございます。そういったことから、少なくとも現在の事務所、アクロスでの事務所ほどの面積、広さは必要ないと判断をしたところでございます。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "それを受けて、FOF側から、今後、この事務所をどこかに移転するとか、そういう方針は示されているんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "具体的にはまだですね。どこにということは決まってないと思います。これは、FOFの今後の活動等もFOFとして考えていただき、それに見合った、または適切な場所を考えていただくべきであると考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 7,
        title: "ＦＯＦへの研修派遣と賃借料支援の今後",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "それから、研修派遣については、必要性がないのではないかという御見解を述べていただきましたが、それ以外に賃借料等の支援をされていたと思います。これについて、現在、どのようにお考えなのか、伺えますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "国連ハビタット福岡本部への支援の事例も踏まえて、我々、この国際機関に対する支援をしてきたわけですが、今後については、今、行革審においても御審議が行われ、厳しい御意見もいただいています。この審議を踏まえて、適切に判断をしていきたいと思います。",
          },
          {
            speaker: "reporter",
            speaker_name: "KBC",
            content: "総論として、誘致してきた身ではあるので、引き続き支援はしていくというお考えなのか、そもそもそうでもないのか、今はどういう状態でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "誘致に当たって、アジア獣医師会連合との協議も行っていますので、今後、行革審の御審議等も踏まえ、我々としても、アジア獣医師会連合とも協議を行っていく必要があると思いますので、今の段階で結論を申し上げるのは時期尚早かと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 8,
        title: "ＦＯＦの新事務所探しと家賃支援継続の可否",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "FOFですけど、そうすると、新しい事務所は県が探すわけではなくて、FOF自らに探してもらうということですよね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "当然、そうです。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "それを支援するしない、新しい事務所の家賃を。それは、行革審の判断を踏まえてということで、だから、家賃の支援自体をやめる可能性もあるということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね、その可能性は排除しません。先般、津田会長も、全面撤退も排除しないという行革審としての見解を述べられていますので、行革審の御審議を、しっかりと我々も見、そして受け止めてまいりたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 9,
        title: "過剰なスペースを借り上げてきたことに対する認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "見直しの理由について、10人程度勤務することを前提に借りていたということで、結果論かもしれないですけど、要は、県が言い値で過剰なスペースを借りて、税金を無駄に支出していたということになるかと思いますけど、それについての知事の御見解はいかがでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "当時、FOFといいますか、アジア獣医師会連合としても、そのような体制をもって、福岡というか、日本におけるアジア獣医師会連合の拠点として、これを活用していくお考えだったと思います。我々も、その結果といいますか、そのような見通し、事業計画を尊重して、これが可能であるような支援をしていたということでございます。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "特段問題だったとはお考えではないということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "それは、結果として、今、体制がそこまで増えていないことはありますが、あくまでもその段階におけるFAVAとして、また、FOF自身の事業計画を尊重して、これを支援してきたということでございます。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "その後、見直しをせずに放置して、見直しがこれまでされてなかったことに、特段、問題ではないということですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "ワンヘルス総合推進課です。一番最初に契約した後、一度更新をしてます。今回、2回目の更新期限を迎えるということで、2年間ということで、2年置きの今の借り上げ物件の契約でしたので、今後、2年間、来年度で、更新を迎えるということで、今回、見直しをするということで対応をしています。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "要は、実態と合わない支援をしていたのに、一度更新してることについては、特段、問題だとお考えではないということですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "実態と合わない？",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "その時点で、10人いなかったんですよね。10人のスペースを支援していた。知事の御認識をお伺いしたいんですが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今、申しましたように、あくまでもアジア獣医師会連合、FOFとしても、そういう体制を充実して、様々な海外活動、あるいは国内における事業活動を展開していく計画を持っていたと思いますので、それが可能になるような支援をしてきたということでございます。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 10,
        title: "補助が行われていた政経セミナーの県議名",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "あと、部課長会について1点、平成22年度の政経セミナーで、県議お一人のセミナーと。これはどなたのセミナーになりますでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "福祉総務課です。今、現職の江口善明県議ではなくて、別人の江口県議です。",
          },
          {
            speaker: "reporter",
            speaker_name: "朝日新聞",
            content: "わかりました、ありがとうございます。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "もう御退任というか、今、現職ではないですね。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 11,
        title: "平成22・23年度の部課長会からの補助金額の詳細",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "部課長会の関係ですけど、一応、知事が補助を受けていた分で参加回数は、トータル何回になるのかと、改めて詳細、23年度はどの会合に参加し、幾らの補助を受けていたか。22年度はどれに参加して、幾らの補助を受けていたか、詳細をいただいてもよろしいですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "詳しい資料は原課が確認していますので、そちらから。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "平成22年度については、分かる範囲ですが、田中議長、林副議長、そして江口県議のセミナーです。支出の金額は、はっきり分かりません。会費の金額もはっきり分かりません、残っている記録では。ただ、恐らく1回当たり1万円であろうということが考えられるところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "参加費は幾らか分からないですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "分からないです。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "補助は1万円だという記録は残ってるのか、推論なのか、どちらでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "推論です。合計金額と参加人数から割り出した推論です。次に、平成23年度ですけど、原口議長の就任祝賀会です。それについては、参加人数などのメモがございませんので、会費、それから幾らを補助したのかも分かりません。以上です。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 12,
        title: "当時の支払いと補助の仕組みに対する記憶の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "関連で、これまでの御説明では、恐らく部会長会はあったんじゃないかということと、ただ、支出する仕組み自体は御存じなかったということですけど、当時の支払いの記録から、2万円なのか、1万円なのか、割と庶民感情からすると大きな話で、記憶がないところの見解をもう一度いただきたいですけど。当時も補助をされてた記憶はなかった、忘れたのか、どういう御見解でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "自分で祝賀会に出席をしてたということ、あるいは、その場合に会費を支払っていたであろうことについては、以前から私は申し上げてきたことです。ただ、まさに15年以上も前のことでして、当時の一つ一つの支払い、あるいは精算方法といったことまでは覚えていません。これが事実でして、私自身の記憶だけでは分からないことがあります。そういったことがありますので、いろいろな人に私も聞いたり、あるいは、今、福祉こども政策部が調べてくれたりということでありまして、当時の記録を確認することが重要だと考えていました。今回、そういう記録が不十分な形ではありますが、見つかったということなので、私自身に関わることも含めて、県民の皆さまに明らかにすべきと考えて、公表したということです。",
          },
          {
            speaker: "reporter",
            speaker_name: "読売新聞",
            content: "十五、六年前の出来事ですけど、不適切だったとか、どういう認識でしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "当時は慣例的に、特定の政治団体とか政治家を応援するという政治的な意図を持って、多分、私も含め、当時の幹部職員の皆さんも、こうした祝賀会に出席をしておったのではないと思います。慣例的に、そういうものに出席をしていたということであります。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 13,
        title: "部課長会費の徴収方法・補助率・キックバックの有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "当時、部課長会の話ですけど、これ、給与天引きで会費が取られていたんでしょうか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "分かりません。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "分からないのが事実ですね。ただ、多分、そういう形じゃないのかなと思います。一々、部課長会の庶務をやっていた人が、部長や次長や課長たち全員とか、みんなから集めて回ることはおそらくしないで、親睦会費として給与から引き去る形をしておったのではないかと考えます。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "補助率は半額ということですよね。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "それも明確には。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "明確な記録は残っていません。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "分からない、これ以上。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "はい。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "お金がキックバックで返ってきた記憶はあるでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "ありません。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 14,
        title: "親睦会から政治資金パーティー券を補助することへの違和感",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "互助会で、そうした政治資金パーティーを買うこと、購入費に充てること、そのこと自体は、当時、服部知事は、違和感はなかったんでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "互助会？その親睦会としてでですね。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "親睦会の中から政治資金パーティー費を出すこと。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "その当時に、親睦会から補助が出ておったという認識を持っていたかどうかになるわけですが、はっきりそこを覚えていません。それと、特別の政治的な意図等を持って、そういう会合に、議長の祝賀会とかに出ておったものではないので、慣例的に出ていましたので、そういった意識のもとで対応していたということです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 15,
        title: "これまでの説明と今回判明した事実との整合",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "職員だけでなく、県民の方からも、服部さんが知らないわけがないという指摘は、かなり多くありました。そうした中で、今回、記録が見つかったことで、認識が修正されると思うんですけど、改めて、今までの説明と、今回分かったこと、どういうふうに考えていらっしゃいますでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まず、申し上げたいのは、部課長会という組織を知らなかったとは申し上げていません。私も部課長会に属しておったことがあります。そこはもちろん。ただ、その部課長会から、政治資金パーティー、祝賀会等の会費に対して、幹部職員、私も含めて、補助が行われていたかどうか記憶がないと申し上げていたことでして、この点について今回、福祉こども政策部の調査によって、一定の資料が見つかったということで、県民の皆さまに明らかにすべきであると考えて、今日、お話をさせていただいているところです。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "県民や職員に誤解を与えたとは思いませんか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "誤解を与えるというか、それを私が隠していたと受け取られるのは、非常に本意ではありませんし、また、そういう意図は一切ありませんでしたし、今もありません。記憶にないというのは、誠に申し訳ないですけど、事実でありまして、その中で不確定なことを申し上げるべきではないということで、これまでも申し上げています。ただ、今回、調査をしてくれて、そういうメモが見つかったことで、一定のところ、つまり金額は不確定であっても、補助を行う仕組みがあったんだということが明らかになりましたので、これは県民の皆さまに御報告すべきと思い、もちろん第三者委員会において、まだ、私も第三者委員会に出ていませんけど、この点については、お話をさせていただきたいと思っています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 16,
        title: "ワンヘルス推進宣言の目標設定と市町村への働きかけの適切性",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "あと、ワンヘルスの市町村の推進宣言に関してお伺いさせていただきます。市町村が主体的に宣言するもので、県は指導しないということでしたけど、本紙の開示請求の資料などで、県が宣言文のひな形を作っていたり、自治体に提供したり、また、2026年度までに、福岡の全市町村がすべて宣言するようにという目標を立てていて、自治体にも協議の場で説明した上で、宣言するように協力をお願いした記録などが見つかっています。そもそも、主体的に宣言するなら、そうした目標を設けたり、ひな形を作ったりする必要性がないのではないかと思うんですが、その点は、知事はどうお考えでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "まず、みやま市が推進宣言を行っていただいたことを皮切りとして、まさに自主的に、北九州市等も含めて、宣言が行われました。正確に年数を覚えていませんが、約半数、60市町村のうち半数の自治体が宣言を行われたという状態になっています。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "市町村の推進宣言は、市町村から宣言が始まりまして、市町村で宣言がある程度半数ぐらいになるに従って、県としてもしっかり、住民に近い市町村にそういう取り組みを推進してもらおうということで、働きかけを行ってまいりました。先ほど、ひな形ということもございましたけど、市町村から、自分の市であれば、環境の関係でこんなことをやっているので、こういう文章を作って、入れ込みたいので見てくれという申し出があったり、ほかの市が作られている宣言文を提供してもらえないだろうかというお話がありました中で、いろいろ、こういうふうに他市さんのがありますと助言とかはさせていただいた経緯があります。最終的には、半数を超えていなかったので、県からも、ぜひ、機運醸成のために、しっかり市町村も協力してもらいたいということで、お願いに回った経緯があります。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "住民の皆さまに一番近い基礎的な自治体、市町村ですので、その皆さまが我々と一緒になって、さまざまな啓発活動等を行っていただくことは、ワンヘルスの考え方、命を守る、環境を守る、こういったことを県民の皆さまに知っていただく上で、非常に効果的であると思います。ただ一つ、先ほどの御質問がありましたが、2026年までに目標を立てて、そういう意識は、私は全く持っていませんでしたし、今も持っていません。過ぎたことですけど、そういう期限を定めてということは考えていませんでした。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今、知事の認識で、期限を定めていないということでしたけど、一方で、開示請求の資料の中には、目標が書かれているんです、2026年度までと。なぜ、その目標が庁内でできたと思われますか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "おそらく、今の計画期間が、令和8年中が計画期間なので、当時、どういったいきさつでそういう話になっているのは分かりませんが、多分、今計画中にある程度しっかりと市町村の協力体制を進めておきたいということで、担当課と市町村担当局で話す中で、そういった意見が交わされることがあろうかと思います。ただ、具体的に何年度を目標という形で進めていったという形ではありません。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "知事の中で、もともと、そういう目標とか立てるものじゃないという意識がある中で、自治体に対して、つまり、2026年度までに全市町村が宣言するのを目指していると伝えた上で、協力をお願いしたいと議事録であるんですけど、そうしたことをしているのは適切だと考えますか。結果的に不適切になると考えますか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "昨日、関連条例2つの見直しについて、県議会で議決をされましたが、この条例の中でも、県の責務として、啓発活動等を反復継続して行うことと、知事自身の義務付けが行われています。こういったことも含めて、県民の皆さまへの啓発活動をしっかりやるべしということが、条例の考え方としてもあったことを踏まえて、我々もさまざまな取り組みをしてきたと考えていまして、そういう中で、市町村の皆さまにも、先行してといいますか、先例をお示ししながら、御協力をお願いしてきたということだと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "いや、適切かどうかを、知事の認識を聞いているんですけど、目標を伝えるということが。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "目標を伝えていたんですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "おそらく、市町村とかで、自分たちの中で、庁内とかでいろいろ調整する中で、いつぐらいを目標に進めていったらいいですかという話の中で、おそらく、今計画中にしていただければという話とかを、やり取りの中でしているんだろうと思います。うちのほうで、明確に、政策支援課の方で、議事録か何かでおっしゃってるんだろうと思いますけど、当時、そういう話を個別にしているのか、記録はありますけど、全部は残っていないものですから、はっきりしたことは言えないですけど、当時、そういうやり取りを少ししているのであれば、今の計画は令和8年度中が計画期間なので、計画期間の中で市町村にも、ぜひ協力してもらいたいということで、お話ししているんだろうと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "今の説明を受けられて、適切だったかどうか、知事はどうお考えですか。もしくは、確認していただいた上でも。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "そうですね。事業課の今の説明にありますように、我々、県として、市町村の皆さまに積極的に御参画、御協力をいただきたいというお願いをして回ったと。そういう中で、一つの推進行動計画ですか、そのことも御説明をして、お願いをしてきたんだと思っています。ただ、その中で、2026年までにやってもらわなければ困るとか、あるいは強制するようなことは、多分、そういう発言はしていない。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "おそらく、当時の協議メモとかを見たときに、どちらの市町村か忘れましたけど、おそらく、何年度ぐらいまでにやっていったらいいのかみたいなことを聞かれた中で、令和8年度というのが残ってたとお伺いしてますけど、それは、おそらくうちのほうでも、何で令和8年度と当時言われているのか、明確な記録がないので。おそらく、今の推進行動計画の期間は、令和8年度が最終年度になっていますので、その計画期間中に、市町村の皆さまに御協力いただければというところで、お話をしたんじゃなかろうかと、今の段階としては。いろいろ調べましたけど、そういうふうにしかお答えすることができません。御了承いただければと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 17,
        title: "執行部の海外視察に同行した県議の不適切行為の有無",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "今、ちょっと問題になって、海外視察に関してお伺いしたいですけど、今、県議会で不適切な行為が繰り返されたことが明らかになっています。知事が、県議員を同行して、要請して一緒に行ったことがあったんですけど、そこで、何か不適切な行為を聞いたり、あるいは確認したことはないでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "我々の県の海外活動については、御存じのとおり、知事、副知事を団長とする執行部の活動、それとは別に、県議会が独自で行われる調査・視察活動があります。今のお尋ねは、我々の執行部が行う活動について、県議に同行を求めた際に、今回、問題になっているような行為がなかったか、そういうものが見聞きしなかったかという御質問でよろしいですね。",
          },
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "そうです。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "全くございません。そもそも、はっきり申し上げておきますが、我々の執行部の海外活動において、ゴルフなど、遊興的な行為を行程に組み込むこと、また、行うことも一切ありませんし、また、物見遊山的な観光も排除してまいりました。私自身。こういったことでありますので、我々の活動に同行していただいた県議の皆さまには、我々の日程に沿って、行動していただいたと思っています。もちろん、部分的に別行動を取るケース、時間的に、訪問できる人数が限られた場合に、入れない県議と別行動という場合もありましたが、そのような際においても、ゴルフなどを行っていることを我々は感じることはありませんでした。まず、我々の活動において、そういったものが行われていることはないと思います。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 18,
        title: "藏内前議長のスイートルーム利用に対する知事の認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "RKB",
            content: "もう一点、前議長の藏内勇夫氏がスイートルームに泊まっていたことなどが明らかになっています。知事自身は、藏内氏が最高待遇を受けていることは全く知らなかったんですか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これも二つありまして、従来から慣例的に知事や議長については、一般職員よりもワンランク上の部屋を使うという慣例で用意がされていました。この点についても、私は昨年の10月に、職員と同等クラスの部屋にして、何の不都合もないと。特に、要人が訪ねてきた経験も、知事となって海外に行った経験から考えれば、そういう必要もないと思いましたので、知事であれ、議長であれ、職員と同等クラスの部屋を使うことと、昨年10月の段階で改めたところです。今回の藏内氏が最高待遇を受け、スイートルームと言われるような部屋にということは、全く私も存じていませんし、我々の活動において、そのようなことはなかったと考えています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 19,
        title: "平成23年度の部課長会支出の参加人数",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "パーティー券のことで確認ですけど、23年は5人で行かれたということ。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "23年度については分かりません。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "それも全部分からないですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "分からないです。22年はメモが残っていまして、5人と書いてあります。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "22年の議長ですね。",
          },
          {
            speaker: "secretariat",
            speaker_name: "福祉総務課",
            content: "議長と江口県議の方は5人と書いてあります。",
          },
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "それぞれの行かれた方とかは分からないですか、課長だとか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "司会",
            content: "確認して、またあとでお流しします。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 20,
        title: "当時の慣例に従ったことへの現在の認識",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "西日本新聞",
            content: "分かりました。知事は慣例で当時行かれて、不適切かどうかという認識はなかったということだったんですけど、今現在、振り返って、当時、慣例だから仕方なかったという認識なのか、それとも当時、部長として、それを気づかなかった、それを止められなかった。現在の認識、適切だったのか、それをお伺いします。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "これも、かねてから申し上げていますように、こういうことが行われてきたのは、40年来にわたる、いろいろな議会議員と職員、我々職員との間の、あたかも上下関係であるような誤った意識、また悪しき慣習、慣例、慣行、この一つであると思っています。そういった中で、こういう祝賀会にも参加をしないことによって、議会との関係が円滑にいかなくなることを恐れて、こういうことに、私、あるいは幹部職員も出席をしてきた、余儀なくされてきたんだと思っています。この点については、もっと早く声を上げ、そして見直すべきであったと反省しています。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 21,
        title: "ＦＯＦへの解約方針の伝達経緯とＦＯＦ側の反応",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "FOFに関連して、知事としては方針を出されたのがいつで、内々にFOFにお伝えされて、向こうからどういう反応があったか、その辺を教えていただいていいですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "もともと9月議会で、当初は10人程度という想定になっているということで、今の実態と違うということで、活動実態に見合ったことで、10月中旬からお話を始めまして。これも何度かやり取りをする中、また、行革審がその間、11月25日にもありましたので、そういった中でお話をして、最終的には12月中旬ぐらいに、取りあえず、今のアクロスには、一旦、解約をする方向でということをお伝えしたわけです。ただ、今後の体制とかについては、まだ、向こうもはっきりしないところもありますので、今後の支援については、行革審の状況等を踏まえて、最終的には判断したいと考えています。",
          },
          {
            speaker: "reporter",
            speaker_name: "共同通信",
            content: "向こうから、反対とかそういう反応はなかったですか。",
          },
          {
            speaker: "secretariat",
            speaker_name: "ワンヘルス総合推進課",
            content: "もともと覚書には、県がしっかりと支援するというのがありますので、向こうとしては、引き続きの支援自体についてはありますけど、活動実態として10人いないという事実がありますので、その点については向こうも、今のスペースが広すぎることに関しては、そこは御了承いただいていますので、今後の分をどうするか、今、お話をしているところです。",
          },
        ],
      },
      {
        item_type: "qa",
        order_index: 22,
        title: "慣例に染まってきた知事のリーダーシップで改革を成し遂げられるか",
        summary: null,
        turns: [
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "今の部課長会の話もそうですけど、知事自身もこれまでの慣例にかなり染　　　　　　まってきた中でだと思います。改革のことをいろいろとお話になられてますけど、知事御自身のリーダーシップでそれが成し遂げられるのか、かなり県民も不安に思う部分があると思いますが、これまで、改革の必要性だったり、そういう部分はお話になりますけど、知事御自身がそれをできるのかということについて、知事御自身の言葉でしっかり、年の最後ですし、お言葉でいただきたいですけど、よろしいでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "今、私が信頼を取り戻すんだと言って、そのことについてストレートに、すべての皆さまに受け止めていただけるとは思っていません。これは、言葉ではなく行動で示し、改革の結果で示すものだと思っています。我々が今まで行ってきたことについて、しっかりと事実を究明し、明らかにし、そして徹底的に掃除をしていきます。そして、きれいになった土台の上で、これから何を育てていくのか、これを進めていかなければいけない。これが私の責任というか、使命だと思っています。私の任期にある間に、次の世代にこのような誤ったことや悪しきことを、繰り返されるような根っこを残しちゃいかんと思っています。この根っこから引っこ抜いて、土台も土の中もきれいにして、そして、次の世代に引き継ぐ。また同時に、県民の生活は待ってくれません。厳しい地域間競争もあります。こういう中で、福岡県の発展も併せて進めていかなければいけない、副首都の実現もそうです。こういうこともしっかりと進めていけるように、改革がゴールではありませんから、県民の皆さんは、改革をするのは当たり前だと思っていらっしゃる。改革は大前提であります。この大前提である改革を、大掃除をしっかりやって、その上で次へのステップを踏んでいく、この道筋をつけていくことが私の責任だと思っています。",
          },
          {
            speaker: "reporter",
            speaker_name: "毎日新聞",
            content: "内部に長くいた御自身に、それができるとお思いでしょうか。",
          },
          {
            speaker: "governor",
            speaker_name: null,
            content: "内部に長くいたからこそ、えらそうに言ってはいけませんし、言うつもりもありませんが、この現場、あるいは職員の不安とか悩み、また、いろんな倫理規則を変え、あるいは県民の皆さんの利益を守るために、不当な要求を排除するための条例も決めました。しかし、こういうルールとか仕組みだけを決めれば、すぐに大丈夫なのか、それは違うと思います。現場の職員って、いろんな人、議員さんも含めて接します。そういう中で、迷いもある、困りもある、困難もある。そういうのが現場だと思うんです。そういうことがイメージできるといいますか、私も現場を踏んできて、実際に県庁の中でやってきた。そういったことについてイメージすることができます。そういうことも含め、また仲間の職員の声もしっかりと吸い上げて、だから、今まで県庁でやってきたからこそ、分かることがあると思いますので、それを、また反省と経験を糧にして、改革を進めて、前に進めていきたいと思います。",
          },
        ],
      },
    ],
  },
];

async function seedPressConferences() {
  const supabase = createAdminClient();
  console.log("🌱 Starting press conference seeding...");

  try {
    for (const pc of pressConferences) {
      console.log(`\n📰 Processing: ${pc.title} (${pc.slug})`);

      const { data: existing } = await supabase
        .from("press_conferences")
        .select("id")
        .eq("slug", pc.slug)
        .maybeSingle();

      if (existing) {
        console.log(`  ⏭️  Already exists, skipping.`);
        continue;
      }

      const { data: insertedPc, error: pcError } = await supabase
        .from("press_conferences")
        .insert({
          slug: pc.slug,
          title: pc.title,
          held_at: pc.held_at,
          youtube_url: pc.youtube_url,
          status: pc.status,
        })
        .select("id")
        .single();

      if (pcError || !insertedPc) {
        throw new Error(`Failed to insert press conference: ${pcError?.message}`);
      }

      console.log(`  ✅ Inserted press conference: ${insertedPc.id}`);

      for (const item of pc.items) {
        const { data: insertedItem, error: itemError } = await supabase
          .from("press_conference_items")
          .insert({
            press_conference_id: insertedPc.id,
            item_type: item.item_type,
            order_index: item.order_index,
            title: item.title,
            summary: item.summary,
            material_url: item.material_url ?? null,
            detail: item.detail ?? null,
          })
          .select("id")
          .single();

        if (itemError || !insertedItem) {
          throw new Error(
            `Failed to insert item "${item.title}": ${itemError?.message}`
          );
        }

        if (item.turns.length > 0) {
          const turnsToInsert = item.turns.map((turn, idx) => ({
            press_conference_item_id: insertedItem.id,
            speaker: turn.speaker,
            speaker_name: turn.speaker_name,
            content: turn.content,
            order_index: idx,
          }));

          const { error: turnsError } = await supabase
            .from("press_conference_turns")
            .insert(turnsToInsert);

          if (turnsError) {
            throw new Error(
              `Failed to insert turns for "${item.title}": ${turnsError.message}`
            );
          }
        }

        console.log(
          `  📝 Item: ${item.title} (${item.turns.length} turns)`
        );
      }
    }

    console.log("\n🎉 Press conference seeding completed!");
  } catch (error) {
    console.error("❌ Error seeding press conferences:", error);
    process.exit(1);
  }
}

seedPressConferences();
