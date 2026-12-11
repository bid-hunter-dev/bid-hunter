import SectionPage from "../section-page";

export const metadata = { title: "공지사항" };

type Notice = {
  id: number;
  title: string;
  date: string;
  type: "공지" | "업데이트" | "이벤트";
  content: string;
};

const notices: Notice[] = [
  {
    id: 1,
    title: "BID HUNTER 서비스 오픈 안내",
    date: "2026-12-11",
    type: "공지",
    content:
      "안녕하세요, BID HUNTER 서비스가 정식 오픈되었습니다. AI 기반 입찰공고 분석 플랫폼으로 나라장터의 입찰공고를 자동 수집하고 AI가 사업 기회를 분석하여 유망한 입찰을 추천해 드립니다. 많은 이용 부탁드립니다.",
  },
  {
    id: 2,
    title: "AI 분석 기능 업데이트",
    date: "2026-12-11",
    type: "업데이트",
    content:
      "AI 사업기회 점수 분석 기능이 업데이트되었습니다. 사업 분류별 점수 분포, 위험도 분석, 진입 난이도 평가 등 더욱 정확한 분석 결과를 제공합니다. 통계 메뉴에서 확인하실 수 있습니다.",
  },
  {
    id: 3,
    title: "관심 키워드 알림 기능 추가",
    date: "2026-12-11",
    type: "업데이트",
    content:
      "관심 키워드를 등록하면 해당 키워드가 포함된 입찰공고를 쉽게 찾을 수 있는 기능이 추가되었습니다. 최대 20개의 키워드를 등록할 수 있으며, '관심 키워드' 메뉴에서 이용하실 수 있습니다.",
  },
  {
    id: 4,
    title: "소셜 로그인 지원 (Google, 카카오)",
    date: "2026-12-11",
    type: "공지",
    content:
      "Google 계정과 카카오 계정으로 간편하게 로그인할 수 있습니다. 로그인 페이지에서 원하시는 소셜 로그인 방식을 선택해 주세요.",
  },
];

const typeBadgeClass: Record<Notice["type"], string> = {
  공지: "bg-blue-900/50 text-blue-400",
  업데이트: "bg-green-900/50 text-green-400",
  이벤트: "bg-amber-900/50 text-amber-400",
};

export default function NoticesPage() {
  return (
    <SectionPage
      title="공지사항"
      description="BID HUNTER의 새로운 소식과 업데이트를 확인하세요."
    >
      <div className="space-y-4">
        {notices.map((notice) => (
          <article
            key={notice.id}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${typeBadgeClass[notice.type]}`}
              >
                {notice.type}
              </span>
              <time className="text-sm text-slate-500">{notice.date}</time>
            </div>
            <h2 className="mt-3 text-lg font-bold text-white">
              {notice.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {notice.content}
            </p>
          </article>
        ))}
      </div>
    </SectionPage>
  );
}
