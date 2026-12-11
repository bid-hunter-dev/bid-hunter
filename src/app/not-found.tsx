import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-white">
      <p className="text-7xl font-bold text-blue-400">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-slate-400">
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-6 py-2.5 font-medium hover:bg-blue-500"
        >
          홈으로
        </Link>
        <Link
          href="/dashboard"
          className="rounded-lg border border-slate-700 px-6 py-2.5 text-slate-300 hover:bg-slate-800"
        >
          대시보드
        </Link>
      </div>
    </div>
  );
}
