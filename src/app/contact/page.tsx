import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "문의하기",
  description: "BID HUNTER 서비스에 대해 문의하세요. 도입 상담, 기술 지원, 제휴 문의를 받습니다.",
};

const inquiryTypes = [
  {
    title: "도입 상담",
    description: "엔터프라이즈 플랜, 팀 도입, 맞춤 기능에 대해 상담합니다.",
    email: "sales@bidhunter.kr",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  },
  {
    title: "기술 지원",
    description: "서비스 이용 중 문제가 있으시면 고객지원팀에 문의하세요.",
    email: "support@bidhunter.kr",
    icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
  },
  {
    title: "제휴 문의",
    description: "API 연동, 데이터 제공, 파트너십에 대해 논의합니다.",
    email: "partner@bidhunter.kr",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800/50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="text-2xl font-bold text-blue-400">BID HUNTER</Link>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-sm text-slate-300 hover:text-white">요금제</Link>
            <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white">대시보드</Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <h1 className="text-center text-4xl font-bold">문의하기</h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
          BID HUNTER 서비스에 대해 궁금한 점이 있으시면 언제든 문의하세요.
        </p>

        {/* Inquiry types */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {inquiryTypes.map((type) => (
            <div key={type.title} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600/20">
                <svg className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={type.icon} />
                </svg>
              </div>
              <h2 className="mt-4 text-lg font-semibold">{type.title}</h2>
              <p className="mt-2 text-sm text-slate-400">{type.description}</p>
              <a
                href={`mailto:${type.email}`}
                className="mt-4 inline-block text-sm text-blue-400 hover:text-blue-300"
              >
                {type.email}
              </a>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div className="mt-16 mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold">문의 양식</h2>
          <p className="mt-2 text-sm text-slate-400">아래 양식을 작성해주시면 영업일 기준 1일 이내에 답변드립니다.</p>

          <form
            action="https://formsubmit.co/sales@bidhunter.kr"
            method="POST"
            className="mt-8 space-y-5"
          >
            <input type="hidden" name="_subject" value="BID HUNTER 문의" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://bidhunter.kr/contact?sent=true" />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-300">이름</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                  placeholder="홍길동"
                />
              </div>
              <div>
                <label htmlFor="contact-company" className="block text-sm font-medium text-slate-300">회사명</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                  placeholder="회사명"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-slate-300">이메일</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                placeholder="email@company.com"
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-300">연락처</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                placeholder="010-0000-0000"
              />
            </div>

            <div>
              <label htmlFor="contact-type" className="block text-sm font-medium text-slate-300">문의 유형</label>
              <select
                id="contact-type"
                name="type"
                required
                className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white"
              >
                <option value="">선택하세요</option>
                <option value="도입 상담">도입 상담</option>
                <option value="기술 지원">기술 지원</option>
                <option value="제휴 문의">제휴 문의</option>
                <option value="요금 문의">요금 문의</option>
                <option value="기타">기타</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-slate-300">문의 내용</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                className="mt-2 block w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder-slate-500"
                placeholder="문의하실 내용을 입력해주세요."
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500"
              >
                문의하기
              </button>
              <span className="text-xs text-slate-500">영업일 기준 1일 이내 답변</span>
            </div>
          </form>
        </div>

        {/* Office info */}
        <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold">회사 정보</h2>
          <div className="mt-4 grid gap-4 text-sm text-slate-400 sm:grid-cols-2">
            <div>
              <p className="text-white">BID HUNTER</p>
              <p className="mt-1">사업자등록번호: 000-00-00000</p>
              <p>통신판매업신고번호: 제0000-서울강남-0000호</p>
            </div>
            <div>
              <p>대표이메일: support@bidhunter.kr</p>
              <p>운영시간: 평일 09:00 - 18:00</p>
              <p>주소: 서울특별시 강남구</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">&copy; 2026 BID HUNTER. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-slate-400">
            <Link href="/terms" className="hover:text-white">이용약관</Link>
            <Link href="/privacy" className="hover:text-white">개인정보처리방침</Link>
            <Link href="/" className="hover:text-white">홈</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
