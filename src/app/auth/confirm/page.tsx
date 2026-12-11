import Link from "next/link";

export default function ConfirmPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-900/50">
          <svg className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-bold">이메일을 확인해주세요</h1>
        <p className="mt-3 text-slate-400">
          가입하신 이메일로 인증 링크를 보냈습니다.
          메일함에서 인증 링크를 클릭하면 가입이 완료됩니다.
        </p>
        <div className="mt-8 space-y-3">
          <Link
            href="/login"
            className="block rounded-lg bg-blue-600 px-6 py-3 font-medium hover:bg-blue-500"
          >
            로그인 페이지로 이동
          </Link>
          <p className="text-xs text-slate-500">
            메일이 오지 않으면 스팸함을 확인하거나{" "}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300">고객지원</Link>에 문의하세요.
          </p>
        </div>
      </div>
    </div>
  );
}
