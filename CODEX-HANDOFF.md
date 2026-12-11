# BID HUNTER - Codex 핸드오프 프롬프트

이전 세션에서 중단된 작업을 이어서 진행해주세요.

## 프로젝트 개요
- **BID HUNTER**: 나라장터 공공입찰 AI 분석 플랫폼
- **스택**: Next.js 16.5.1 + React 19.3.1 + Supabase + Tailwind CSS
- **배포**: Vercel (https://bid-hunter-beta.vercel.app)
- **GitHub**: bid-hunter-dev/bid-hunter (Public)
- **Supabase**: mnqiilscfzkzzmxsixtm.supabase.co

## 완료된 작업
1. ✅ 전체 사이트 개발 완료 (대시보드, 입찰 목록, 상세, 업종 분석, 통계, 프로필, 결제 등)
2. ✅ 보안 강화 (CSP, 오픈 리다이렉트 방지, 웹훅 서명 검증, Rate limiting)
3. ✅ Vercel 배포 완료
4. ✅ 구글 Search Console + 네이버 웹마스터 등록 완료
5. ✅ AI 낙찰 확률 예측 컴포넌트 (src/app/bids/detail/bid-prediction.tsx)
6. ✅ 경쟁사 투찰 패턴 분석 (bid-prediction.tsx 내 포함)
7. ✅ AI 투찰가격 추천 (bid-prediction.tsx 내 포함)
8. ✅ 입찰 캘린더 페이지 (src/app/calendar/page.tsx + bid-calendar.tsx)
9. ✅ 사이드바에 캘린더 메뉴 추가

## 미완료 작업 (이어서 해주세요)

### 1. 맞춤 알림 설정 보강
- `src/app/alerts/page.tsx` — 현재 키워드 알림만 있음
- 추가할 것:
  - 이메일 알림 ON/OFF 토글
  - 카카오톡 알림 연동 (UI만, 실제 연동은 사업자등록 후)
  - 마감 임박 알림 (D-1, D-3, D-7 선택)
  - 업종별 필터 알림

### 2. 대시보드에 캘린더 위젯 추가
- `src/app/dashboard/page.tsx`에 미니 캘린더 or "이번 주 마감 공고" 위젯 추가
- 추천 사업기회 섹션 아래에 배치

### 3. 빌드 테스트 및 배포
- `npm run build`로 TypeScript 오류 없는지 확인
- 오류 있으면 수정
- git add, commit, push하면 Vercel이 자동 배포

## 주요 파일 구조
```
src/app/
├── dashboard/page.tsx      # 대시보드
├── bids/
│   ├── page.tsx            # 입찰 목록
│   ├── bid-results.tsx     # 입찰 결과 컴포넌트
│   └── detail/
│       ├── page.tsx        # 입찰 상세
│       └── bid-prediction.tsx  # AI 예측/경쟁분석/가격추천 (신규)
├── calendar/
│   ├── page.tsx            # 입찰 캘린더 (신규)
│   └── bid-calendar.tsx    # 캘린더 클라이언트 컴포넌트 (신규)
├── alerts/
│   ├── page.tsx            # 알림 설정
│   └── alert-keywords.tsx  # 키워드 알림 컴포넌트
├── components/
│   ├── app-sidebar.tsx     # 사이드바 (캘린더 메뉴 추가됨)
│   └── app-footer.tsx      # 푸터
├── lib/
│   ├── supabase.ts         # Supabase 서버 클라이언트 (service role)
│   ├── supabase-server.ts  # Supabase 유저 클라이언트
│   ├── bid-dates.ts        # 날짜 유틸
│   ├── bid-detail.ts       # 상세 링크 유틸
│   └── bid-opportunities.ts # 유망 사업 쿼리
└── layout.tsx              # 루트 레이아웃 (SEO 메타태그)
```

## 디자인 규칙
- 다크 테마: bg-slate-950 (배경), bg-slate-900 (카드), border-slate-800 (경계)
- 액센트: blue-400/blue-600 (링크, 버튼)
- 성공: green-400, 경고: yellow-400, 위험: red-400
- 카드: rounded-xl border border-slate-800 bg-slate-900 p-6
- 사이드바: md:ml-64 (데스크톱에서 왼쪽 여백)

## 환경변수 (.env.local)
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- G2B_SERVICE_KEY

## Git 명령어
```bash
git add -A
git commit -m "feat: 설명"
git push origin main
```
Vercel이 main 브랜치 push 시 자동 배포합니다.

## 주의사항
- `import { supabase } from "../lib/supabase"` — 서버 전용 (service role key)
- `import { createClient } from "../lib/supabase-server"` — 유저 인증용
- 모든 페이지에 `AppSidebar`와 `AppFooter` 포함
- Next.js 16이므로 searchParams는 Promise로 await 필요
- `export const instant = false;` 각 페이지에 필요
