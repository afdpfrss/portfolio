// 架空のスタジオの情報(実在の店舗とは関係ありません)
export const studio = {
  name: "みほん",
  full: "ピラティススタジオ みほん",
  kind: "女性のためのピラティスとボディケア",
  address: "〒000-0000 〇〇県〇〇市△△町7-8-9 みほんテラス2階",
  tel: "000-0000-0000",
  hours: "平日 10:00〜21:00 / 土日 9:00〜18:00",
  closed: "毎週月曜日",
  station: "〇〇線「△△駅」南口から徒歩3分",
};

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
