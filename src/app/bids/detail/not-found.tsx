import Link from "next/link";

export default function BidNotFound() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white lg:p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">입찰공고를 찾을 수 없습니다</h1>
        <p className="mt-3 text-slate-300">공고 주소가 바뀌었거나 현재 목록에 없는 공고입니다.</p>
        <Link href="/bids" className="mt-5 inline-block text-sm text-blue-400 hover:text-blue-300">
          ← 전체 입찰공고 돌아가기
        </Link>
      </div>
    </main>
  );
}
