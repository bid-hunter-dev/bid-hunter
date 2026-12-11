import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bid-hunter-beta.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "BID HUNTER | AI 입찰 분석 플랫폼",
    template: "%s | BID HUNTER",
  },
  description:
    "나라장터 입찰공고를 AI로 분석하여 유망 사업기회를 추천합니다. 2,200+ 공고 실시간 수집, AI 점수 분석, 업종별 리포트를 한눈에.",
  keywords: [
    "입찰",
    "나라장터",
    "입찰공고",
    "AI 분석",
    "사업기회",
    "조달",
    "공공입찰",
    "입찰 분석",
    "BID HUNTER",
  ],
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "BID HUNTER",
    title: "BID HUNTER | AI 입찰 분석 플랫폼",
    description:
      "나라장터 입찰공고를 AI로 분석하여 유망 사업기회를 추천합니다. 14일 무료 체험.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BID HUNTER - AI 입찰 분석 플랫폼",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BID HUNTER | AI 입찰 분석 플랫폼",
    description:
      "나라장터 입찰공고를 AI로 분석하여 유망 사업기회를 추천합니다.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION ?? "VP2051o0y2B5flqvI148LZilzAYlHd_lAAsnBsdVSdo",
  },
  other: {
    "naver-site-verification": process.env.NAVER_SITE_VERIFICATION ?? "43970ebd5e062abdafccc881d40c0bbe1b499cb3",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#020617" />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
