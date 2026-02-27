# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui 기반 프로덕션 레디 웹 스타터킷.

## 개발 명령어

```bash
npm run dev      # 개발 서버 실행 (localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 코드 품질 검사
npm run start    # 프로덕션 서버 실행 (build 이후)

npx playwright test          # E2E 테스트 전체 실행
npx playwright test <파일명>  # 특정 테스트 파일 실행

npx shadcn add <component>   # shadcn/ui 컴포넌트 추가
```

## 아키텍처

### 라우팅 구조

- `app/page.tsx` — 랜딩 페이지
- `app/(dashboard)/` — 라우트 그룹: URL에 영향 없이 대시보드 레이아웃 공유
  - `layout.tsx` — Sidebar + Header 레이아웃
  - `dashboard/`, `dashboard/analytics/`, `dashboard/users/` 등
- `app/about/`, `app/blog/`, `app/docs/` 등 — 푸터 링크 서브 페이지

### 컴포넌트 계층

```
components/ui/        ← shadcn/ui 자동 생성 (직접 수정 지양)
components/common/    ← LoadingSpinner, ErrorBoundary, EmptyState, ThemeToggle
components/forms/     ← SubscribeForm, ContactForm, SearchForm (react-hook-form 기반)
components/data/      ← DataTable<TData> (제네릭, 정렬·로딩·빈 상태 내장)
components/layout/    ← Navbar, Footer, Sidebar
components/templates/ ← 랜딩(HeroSection, PricingSection 등) / 대시보드(StatsGrid 등) 섹션
```

### 단일 출처 원칙

| 파일 | 역할 |
|------|------|
| `lib/constants/site-config.ts` | 사이트명, URL, 네비·푸터 링크 등 전역 메타데이터 |
| `lib/validations/` | Zod 검증 스키마 (`subscribe.ts`, `contact.ts`) |
| `types/index.ts` | 공유 TypeScript 타입 (`NavItem`, `SiteConfig`, `TableColumn`) |
| `lib/utils.ts` | `cn()` — Tailwind 클래스 병합 유틸 (clsx + tailwind-merge) |
| `hooks/use-mobile.ts` | `useIsMobile()` — Tailwind `md` 브레이크포인트(768px) 기준 |

## 핵심 개발 패턴

### Server vs Client Component

기본적으로 Server Component를 유지하고, 아래 경우에만 `"use client"` 선언:
- `useState`, `useEffect` 등 React 훅 사용 시
- 브라우저 이벤트 핸들러 직접 바인딩 시
- next-themes, sonner 등 클라이언트 전용 라이브러리 사용 시

### 폼 처리 패턴

react-hook-form + Zod 조합을 일관되게 사용:
```typescript
const schema = z.object({ email: z.string().email() })
const form = useForm<z.infer<typeof schema>>({
  resolver: zodResolver(schema)
})
```
성공/실패 피드백은 sonner toast(`toast.success()`, `toast.error()`)로 표시.

### Tailwind 클래스 병합

동적 클래스가 필요한 모든 경우 `cn()` 사용:
```typescript
import { cn } from "@/lib/utils"
className={cn("기본 클래스", condition && "조건부 클래스", className)}
```

### 제네릭 DataTable

```typescript
// TableColumn의 render로 커스텀 셀 렌더링 가능
const columns: TableColumn<MyData>[] = [
  { key: "name", label: "이름", sortable: true },
  { key: "status", label: "상태", render: (val) => <Badge>{val}</Badge> }
]
```

## 기술 스택 주요 사항

- **Tailwind CSS v4** — `tailwind.config.ts` 대신 `app/globals.css`에서 CSS 변수로 테마 정의
- **shadcn/ui** — `components.json` 기준 New York 스타일, neutral 색상, CSS 변수 기반
- **테마** — `providers/theme-provider.tsx`(next-themes)가 루트 레이아웃에서 래핑, OKLch 색상 공간
- **경로 별칭** — `@/*`가 프로젝트 루트를 가리킴 (`tsconfig.json`의 paths 설정)
