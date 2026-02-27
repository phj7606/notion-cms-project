# Notion CMS 개인 개발 블로그

Notion을 CMS로 활용하는 개인 기술 블로그 스타터킷입니다.
Next.js 15 App Router 기반으로 Notion 데이터베이스의 글을 읽어 블로그 포스트로 렌더링합니다.

## 기술 스택

| 기술 | 버전 | 역할 |
|------|------|------|
| [Next.js](https://nextjs.org) | 15 | 풀스택 프레임워크 (App Router) |
| [React](https://react.dev) | 19 | UI 라이브러리 |
| [TypeScript](https://www.typescriptlang.org) | 5 | 타입 안전성 |
| [Tailwind CSS](https://tailwindcss.com) | v4 | 유틸리티 퍼스트 CSS |
| [shadcn/ui](https://ui.shadcn.com) | latest | 재사용 가능한 UI 컴포넌트 |
| [Notion API](https://developers.notion.com) | latest | 콘텐츠 관리 (CMS) |

## 시작하기

### 1. 저장소 클론

```bash
git clone https://github.com/<your-username>/notion-cms-project.git
cd notion-cms-project
```

### 2. 패키지 설치

```bash
npm install
```

### 3. 환경 변수 설정

`.env.local` 파일을 생성하고 아래 값을 입력합니다:

```env
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_database_id
```

- `NOTION_API_KEY`: [Notion Integrations](https://www.notion.so/my-integrations)에서 발급
- `NOTION_DATABASE_ID`: 블로그 포스트 목록이 있는 Notion 데이터베이스 ID

### 4. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## 개발 명령어

```bash
npm run dev      # 개발 서버 실행 (localhost:3000, Hot Reload)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행 (build 이후)
npm run lint     # ESLint 코드 품질 검사
```

## 프로젝트 구조

```
notion-cms-project/
├── app/                    # Next.js App Router
│   ├── page.tsx            # 랜딩 페이지
│   ├── (dashboard)/        # 대시보드 라우트 그룹
│   │   ├── layout.tsx      # Sidebar + Header 레이아웃
│   │   └── dashboard/      # 대시보드 페이지
│   └── globals.css         # 전역 스타일 (Tailwind v4 테마)
├── components/
│   ├── ui/                 # shadcn/ui 자동 생성 컴포넌트
│   ├── common/             # 공통 컴포넌트 (LoadingSpinner, ErrorBoundary 등)
│   ├── forms/              # 폼 컴포넌트 (react-hook-form + Zod)
│   ├── data/               # 데이터 표시 컴포넌트 (DataTable 등)
│   ├── layout/             # 레이아웃 컴포넌트 (Navbar, Footer, Sidebar)
│   └── templates/          # 페이지 섹션 템플릿
├── lib/
│   ├── constants/          # 사이트 전역 설정 (site-config.ts)
│   ├── validations/        # Zod 검증 스키마
│   └── utils.ts            # cn() 유틸 (Tailwind 클래스 병합)
├── types/
│   └── index.ts            # 공유 TypeScript 타입 정의
└── hooks/
    └── use-mobile.ts       # useIsMobile() 반응형 훅
```

## 라이선스

MIT
