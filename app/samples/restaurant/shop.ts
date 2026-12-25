// 架空の店舗の情報(実在の店舗とは関係ありません)
export const shop = {
  name: "みほん食堂",
  kind: "定食と季節のおかずの店",
  address: "〒000-0000 〇〇県〇〇市△△町1-2-3 みほんビル1階",
  tel: "000-0000-0000",
  hoursShort: "11:00〜14:30 / 17:30〜21:00",
  closed: "毎週水曜日",
  station: "〇〇線「△△駅」東口から徒歩5分",
};

export type MenuItem = { name: string; desc: string; price: number; tag?: string };

export const menu: { cat: string; note?: string; items: MenuItem[] }[] = [
  {
    cat: "定食",
    note: "ごはん・みそ汁・小鉢つき。ごはんの大盛りは無料です。",
    items: [
      { name: "焼き魚定食", desc: "その日の魚を炭火で焼きます", price: 1100, tag: "人気" },
      { name: "鶏の唐揚げ定食", desc: "しょうが醤油に一晩漬けた唐揚げ5個", price: 1000 },
      { name: "豚の生姜焼き定食", desc: "玉ねぎと一緒に甘辛く", price: 1050 },
      { name: "季節の野菜の煮物定食", desc: "肉・魚を使わない定食です", price: 950, tag: "野菜" },
    ],
  },
  {
    cat: "一品",
    items: [
      { name: "だし巻き玉子", desc: "注文を受けてから焼きます", price: 450 },
      { name: "ポテトサラダ", desc: "粗くつぶしたじゃがいもで", price: 380 },
      { name: "揚げ出し豆腐", desc: "", price: 420 },
    ],
  },
  {
    cat: "飲み物",
    note: "アルコールは夜の営業(17:30〜)のみです。",
    items: [
      { name: "ほうじ茶(温・冷)", desc: "", price: 200 },
      { name: "オレンジジュース", desc: "", price: 300 },
      { name: "生ビール(中)", desc: "", price: 550 },
    ],
  },
];

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
