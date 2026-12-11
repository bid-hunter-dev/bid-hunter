import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BID HUNTER - AI 입찰 분석 플랫폼",
    short_name: "BID HUNTER",
    description: "나라장터 입찰공고를 AI로 분석하여 유망 사업기회를 추천합니다.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#020617",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
