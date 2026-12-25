// 架空の会社の情報(実在の会社とは関係ありません)
export const co = {
  name: "みほん建設株式会社",
  short: "みほん建設",
  address: "〒000-0000 〇〇県〇〇市△△町4-5-6",
  tel: "000-000-0000",
  fax: "000-000-0001",
  hours: "8:00〜17:00(日曜・祝日休み)",
};

export type Case = { title: string; kind: "新築" | "リフォーム" | "外構" | "公共工事"; area: string; period: string; text: string; shape: "house" | "flat" | "shop" | "fence" | "bridge" | "kitchen" };

// 施工事例(すべて見本のための架空の事例)
export const cases: Case[] = [
  { title: "木造2階建ての住宅", kind: "新築", area: "〇〇市", period: "工期 約5か月", text: "4人家族の住まい。南側に大きな窓をとり、冬も明るいリビングにしました。", shape: "house" },
  { title: "平屋の住宅", kind: "新築", area: "△△町", period: "工期 約4か月", text: "段差のない平屋。将来の車いすも考えて、廊下の幅を広くしました。", shape: "flat" },
  { title: "キッチンと水まわりの改修", kind: "リフォーム", area: "〇〇市", period: "工期 約3週間", text: "築30年の住宅のキッチン・浴室・トイレをまとめて新しくしました。", shape: "kitchen" },
  { title: "店舗の内装と外壁の改修", kind: "リフォーム", area: "□□市", period: "工期 約1か月", text: "営業を続けながら、夜間に分けて工事を進めました。", shape: "shop" },
  { title: "駐車場とフェンスの工事", kind: "外構", area: "〇〇市", period: "工期 約2週間", text: "車2台分の駐車場の舗装と、目隠しのフェンスを設けました。", shape: "fence" },
  { title: "町道の小さな橋の補修", kind: "公共工事", area: "△△町", period: "工期 約2か月", text: "橋の手すりと路面の補修。通行止めの期間を短くする段取りで進めました。", shape: "bridge" },
];
