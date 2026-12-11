# BID HUNTER

BID HUNTER는 나라장터 입찰 공고와 AI 분석을 보여주는 Next.js 앱입니다. 기존 n8n 워크플로가 공고 수집과 분석을 실행하고 Supabase에 결과를 저장합니다.

## 1. 배포 전 준비

- 로컬에서 확인한 Node.js 22와 프로젝트의 `package-lock.json`을 사용합니다.
- 운영 Supabase 프로젝트에 앱에서 읽는 `bid_search`와 n8n이 사용하는 입찰공고·분석 데이터 및 `unanalyzed_bids` 뷰가 있어야 합니다. 기존 프로젝트를 연결하면 현재 데이터를 그대로 사용합니다.
- `.env.example`을 참고해 로컬 `.env.local` 또는 배포 플랫폼의 서버 환경 변수를 설정합니다.

| 변수 | 용도 |
| --- | --- |
| `SUPABASE_URL` | Supabase 프로젝트 URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 서버용 키. 브라우저에 보내거나 `NEXT_PUBLIC_` 접두사를 붙이지 않습니다. |
| `G2B_SERVICE_KEY` | 선택. 나라장터 공식 첨부 조회를 활성화하는 공공데이터포털 일반 인증키입니다. |

`.env.local`, 실제 키, n8n 백업은 저장소에 올리지 않습니다. Supabase 서비스 키는 RLS를 우회하므로 배포 서비스의 서버 환경 변수에만 등록합니다. [Supabase API 키 안내](https://supabase.com/docs/guides/getting-started/api-keys)

## 2. 로컬에서 운영 빌드 확인

프로젝트 폴더에서 다음 명령을 실행합니다.

```powershell
npm ci
npm run lint
npm run build
npm run start -- --hostname 127.0.0.1 --port 3001
```

[로컬 운영 빌드](http://127.0.0.1:3001)에서 공고 목록, 상세, 관심 공고를 확인합니다. 3001번 포트를 사용하면 3000번의 개발 서버와 별도로 확인할 수 있습니다. [Next.js 배포 안내](https://nextjs.org/docs/app/getting-started/deploying)

## 3. 외부 배포

### Vercel

1. 앱 소스를 비공개 Git 저장소에 올립니다. 이 로컬 폴더를 처음 올리는 경우 `package.json`, `package-lock.json`, `next.config.ts`, 앱 소스, 가이드와 예시 파일을 포함하고 실제 환경 파일과 워크플로 백업은 제외합니다.
2. Vercel에서 **Add New → Project**를 선택해 저장소를 가져옵니다. 프레임워크는 **Next.js**, 루트는 `package.json`이 있는 폴더로 설정합니다.
3. **Environment Variables**에 1단계의 값을 입력하고 **Production**에 적용합니다. Preview에서도 연결이 필요하면 별도 테스트 프로젝트 값을 설정합니다.
4. **Deploy** 후 제공된 HTTPS 주소에서 목록과 상세를 확인합니다. 환경 변수를 변경했다면 변경값이 적용되도록 다시 배포합니다.

앱 도메인에 접근할 수 있는 사람은 공고 화면을 열 수 있습니다. 팀 내부 배포라면 공개 전에 [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection)으로 운영 URL의 접근 범위를 확인합니다. [Vercel Next.js 안내](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Vercel 환경 변수 안내](https://vercel.com/docs/environment-variables)

### 직접 운영할 서버가 있는 경우

서버에 같은 환경 변수를 등록한 후 `npm ci`, `npm run build`, `npm run start`를 실행합니다. 서비스 관리자로 Node 프로세스를 유지하고 HTTPS 리버스 프록시를 통해 외부 요청을 받습니다. [Next.js 자체 호스팅 안내](https://nextjs.org/docs/app/guides/self-hosting)

## 4. n8n 수집과 AI 분석

앱을 Vercel에 올린 뒤에도 n8n 워크플로는 별도로 실행됩니다. 현재 PC의 n8n을 계속 사용할 경우 PC와 n8n이 실행 중이어야 수집·분석이 갱신됩니다. 상시 운영이 필요하면 n8n도 상시 실행 환경으로 옮기고, 기존 워크플로와 인증 정보를 가져온 뒤 해당 환경에서 연결을 확인합니다.

다른 n8n 인스턴스에서 기존 **Bid Hunter - AI Analysis** 워크플로에 마감순 처리를 적용하려면, 먼저 분석 워크플로 하나를 로컬의 비공개 폴더에 백업한 뒤 이 프로젝트의 변환 스크립트를 실행합니다.

```powershell
n8n export:workflow --id=WORKFLOW_ID --output=analysis-original.json
node scripts/prepare-analysis-workflow.mjs analysis-original.json analysis-updated.json
```

`WORKFLOW_ID`는 n8n 편집기에서 확인한 분석 워크플로의 ID입니다. 운영 인스턴스에 가져오기 전에 스테이징에서 Supabase·모델 인증 정보, 수동 실행 결과, 스케줄 활성 상태를 확인합니다. 가져오는 파일에는 원래 워크플로 ID가 남으므로 동일 ID의 기존 워크플로를 갱신할 수 있습니다. [n8n 워크플로 가져오기·내보내기](https://docs.n8n.io/hosting/cli-commands/)

## 5. 배포 후 확인

- 공고 목록과 상세가 열리고, 마감 임박 미분석 공고가 마감순으로 처리되는지 확인합니다.
- 공고를 관심 목록에 저장하고 최신 공고와의 비교 상태를 확인합니다. 관심 공고는 브라우저에 저장되므로 로컬 주소에서 저장한 목록은 새 배포 도메인으로 자동 이동하지 않습니다.
- 상세 화면에서 나라장터 원문을 열고, `G2B_SERVICE_KEY`를 설정했다면 원문 첨부가 있는 공고에서 첨부 링크도 확인합니다.
