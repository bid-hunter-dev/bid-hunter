import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "자주 묻는 질문",
  description: "BID HUNTER 서비스 이용에 대한 자주 묻는 질문과 답변을 확인하세요.",
};

const faqs = [
  {
    category: "서비스",
    items: [
      {
        q: "BID HUNTER는 어떤 서비스인가요?",
        a: "BID HUNTER는 나라장터(G2B) 입찰공고를 AI로 자동 분석하여 귀사에 적합한 유망 사업기회를 추천하는 플랫폼입니다. 사업기회 점수, 진입 난이도, 위험 요소 등을 한눈에 파악할 수 있습니다.",
      },
      {
        q: "어떤 입찰공고를 분석하나요?",
        a: "나라장터(G2B)에 등록되는 물품, 용역, 공사 등 전체 입찰공고를 실시간으로 수집하고 분석합니다.",
      },
      {
        q: "AI 분석은 얼마나 정확한가요?",
        a: "AI 분석 점수는 과거 낙찰 데이터, 공고 조건, 경쟁 현황 등을 종합적으로 고려하여 산출됩니다. 참고 지표로 활용하시되, 최종 입찰 결정은 담당자의 판단이 필요합니다.",
      },
    ],
  },
  {
    category: "요금 및 결제",
    items: [
      {
        q: "무료 체험은 어떻게 이용하나요?",
        a: "회원가입 후 14일간 프로 플랜의 모든 기능을 무료로 이용할 수 있습니다. 체험 기간 중 결제 정보를 입력할 필요가 없으며, 자동 결제가 발생하지 않습니다.",
      },
      {
        q: "어떤 결제 수단을 지원하나요?",
        a: "신용카드, 체크카드, 계좌이체, 카카오페이, 네이버페이를 지원합니다.",
      },
      {
        q: "세금계산서 발행이 가능한가요?",
        a: "네, 사업자등록번호를 입력하시면 매월 세금계산서를 이메일로 발행해드립니다.",
      },
      {
        q: "구독을 중간에 해지할 수 있나요?",
        a: "언제든지 해지할 수 있습니다. 해지하면 현재 결제 주기가 끝날 때까지 서비스를 계속 이용할 수 있으며, 다음 주기부터 요금이 청구되지 않습니다.",
      },
      {
        q: "환불은 어떻게 하나요?",
        a: "결제일로부터 7일 이내에 서비스를 이용하지 않은 경우 전액 환불이 가능합니다. 자세한 환불 정책은 환불 정책 페이지를 참고해주세요.",
      },
    ],
  },
  {
    category: "계정",
    items: [
      {
        q: "팀원과 계정을 공유할 수 있나요?",
        a: "계정 공유는 허용되지 않습니다. 엔터프라이즈 플랜에서는 팀 단위 계정을 제공하며, 각 팀원이 개별 계정으로 로그인합니다.",
      },
      {
        q: "비밀번호를 잊어버렸어요.",
        a: "로그인 페이지에서 '비밀번호 찾기'를 클릭하여 가입 시 사용한 이메일로 재설정 링크를 받을 수 있습니다.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">BID HUNTER</Link>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-sm text-slate-300 hover:text-white">요금제</Link>
            <Link href="/contact" className="text-sm text-slate-300 hover:text-white">문의하기</Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-center text-4xl font-bold">자주 묻는 질문</h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-slate-400">
          궁금한 점이 해결되지 않으면{" "}
          <Link href="/contact" className="text-blue-400 hover:text-blue-300">문의하기</Link>
          를 이용해주세요.
        </p>

        <div className="mt-12 space-y-10">
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-xl font-bold text-blue-400">{section.category}</h2>
              <div className="mt-4 space-y-4">
                {section.items.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-slate-800 bg-slate-900"
                  >
                    <summary className="flex cursor-pointer items-center justify-between px-5 py-4 font-medium">
                      {item.q}
                      <svg
                        className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <p className="border-t border-slate-800 px-5 py-4 text-sm leading-relaxed text-slate-400">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
          <h2 className="text-xl font-bold">아직 궁금한 점이 있으신가요?</h2>
          <p className="mt-2 text-sm text-slate-400">고객지원팀이 도와드리겠습니다.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-blue-600 px-6 py-2.5 font-medium hover:bg-blue-500"
            >
              문의하기
            </Link>
            <a
              href="mailto:rorasiu@icloud.com"
              className="rounded-lg border border-slate-700 px-6 py-2.5 text-slate-300 hover:bg-slate-800"
            >
              이메일 보내기
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
            <Link href="/refund" className="hover:text-white">환불 정책</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
