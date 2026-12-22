export const categories = ["AI", "Web", "自動化", "クラウド"] as const;
export type Category = (typeof categories)[number];
