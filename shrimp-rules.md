# Development Guidelines

## 프로젝트 개요

- **목적**: Notion을 CMS로 사용하는 개인 개발 블로그 (Next.js 스타터킷 기반)
- **스택**: Next.js 16.x (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- **주요 의존성**: @notionhq/client, react-hook-form, zod, sonner, next-themes, Playwright

---

## 프로젝트 아키텍처

### 디렉토리 구조

```
app/
  page.tsx                  ← 메인 랜딩/블로그 목록 페이지
  blog/[slug]/              ← 블로그 포스트 동적 라우트
  category/                 ← 카테고리 필터 페이지
  layout.tsx                ← 루트 레이아웃 (ThemeProvider 포함)
  globals.css               ← Tailwind v4 CSS 변수 테마 정의

components/
  ui/                       ← shadcn/ui 자동 생성 (직접 수정 금지)
  blog/                     ← 블로그 전용 컴포넌트 (PostCard, PostList 등)
  common/                   ← LoadingSpinner, ErrorBoundary, ThemeToggle
  layout/                   ← Navbar, Footer

lib/
  notion.ts                 ← Notion API 클라이언트 및 데이터 fetching 함수
  notion-renderer.tsx       ← Notion 블록 → JSX 변환 렌더러
  constants/site-config.ts  ← 전역 사이트 메타데이터 단일 출처
  validations/              ← Zod 검증 스키마 (subscribe.ts, contact.ts)
  utils.ts                  ← cn() Tailwind 클래스 병합 유틸

types/index.ts              ← 공유 TypeScript 타입 단일 출처
```

---

## 코드 스타일 규칙

- **들여쓰기**: 스페이스 2칸
- **변수명**: camelCase
- **함수명**: 동사로 시작 (예: `fetchPosts`, `handleClick`, `getPageContent`)
- **주석 언어**: 한국어 필수
- **주석 방향**: "왜(why)" 중심 — 로직의 배경과 이유 설명, 단순 나열 금지
- **JSX 블록**: 각 주요 블록에 역할과 동작 방식 주석 작성
- **타입**: 모든 함수 파라미터·반환값에 명시적 TypeScript 타입 사용

### 주석 예시

```typescript
// ✅ 올바른 주석 (왜를 설명)
// Notion API는 페이지당 100개 제한이 있으므로 cursor 기반 페이지네이션 필요
const posts = await fetchAllPosts(cursor)

// ❌ 잘못된 주석 (무엇을 설명)
// 포스트를 가져온다
const posts = await fetchAllPosts(cursor)
```

---

## Server vs Client Component 규칙

- **기본**: 모든 컴포넌트는 Server Component로 작성
- **`"use client"` 선언 조건** (아래 경우에만):
  - `useState`, `useEffect`, `useRef` 등 React 훅 사용 시
  - `onClick`, `onChange` 등 브라우저 이벤트 핸들러 직접 바인딩 시
  - `sonner`, `next-themes` 등 클라이언트 전용 라이브러리 사용 시
  - `react-hook-form` 사용 폼 컴포넌트

### 판단 기준

| 상황 | 결정 |
|------|------|
| Notion API 데이터 fetch | Server Component |
| 블로그 포스트 목록·상세 렌더링 | Server Component |
| 검색 입력, 필터 UI | Client Component |
| 폼 (구독, 문의) | Client Component |
| 테마 토글 | Client Component |

---

## Notion CMS 연동 규칙

### 환경변수 (필수)

```
NOTION_TOKEN=secret_xxx
NOTION_DATABASE_ID=xxx
```

- `.env.local`에 저장, `.env.example`에 키 이름만 기재
- 환경변수 없으면 `lib/notion.ts`에서 명시적 에러 throw

### lib/notion.ts 수정 규칙

- Notion API 호출 함수는 모두 이 파일에서만 정의
- 모든 함수는 `async` Server-side 함수로 작성
- 반환 타입을 `types/index.ts`의 공유 타입으로 명시
- 새 데이터 fetch 함수 추가 시 → `types/index.ts`에 관련 타입 동시 추가 필수

### lib/notion-renderer.tsx 수정 규칙

- Notion 블록 타입별 렌더링 로직만 포함
- 새 블록 타입 지원 추가 시 이 파일에만 추가
- 렌더러는 Server Component로 유지 (인터랙션 없음)

---

## 폼 처리 규칙

- react-hook-form + Zod 조합 필수 사용
- 폼 추가 순서: `lib/validations/`에 Zod 스키마 먼저 정의 → 컴포넌트 작성
- 피드백: `toast.success()` / `toast.error()` (sonner) 사용 필수
- 폼 컴포넌트는 `components/forms/`에 위치

```typescript
// 표준 폼 패턴
const schema = z.object({ email: z.string().email() })
const form = useForm<z.infer<typeof schema>>({
  resolver: zodResolver(schema)
})
```

---

## 스타일링 규칙 (Tailwind CSS v4)

- **테마 변경**: `app/globals.css`에서 CSS 변수로만 수정 (`tailwind.config.ts` 없음)
- **동적 클래스**: `cn()` 유틸 필수 사용 (`lib/utils.ts`)
- **shadcn 컴포넌트 추가**: `npx shadcn add <component>` 명령어만 사용
- `components/ui/` 디렉토리 직접 수정 금지

```typescript
// ✅ 올바른 동적 클래스
className={cn("base-class", isActive && "active-class", className)}

// ❌ 잘못된 동적 클래스
className={`base-class ${isActive ? "active-class" : ""}`}
```

---

## 핵심 파일 동시 수정 규칙

| 작업 | 수정해야 할 파일 |
|------|----------------|
| 네비게이션·푸터 링크 추가/변경 | `lib/constants/site-config.ts` **필수** |
| 새 공유 TypeScript 타입 추가 | `types/index.ts` **필수** |
| 새 폼 컴포넌트 추가 | `lib/validations/`에 Zod 스키마 **먼저** 생성 |
| 새 Notion 데이터 함수 추가 | `lib/notion.ts` + `types/index.ts` 동시 |
| 테마 색상 변경 | `app/globals.css` CSS 변수만 수정 |
| 새 블로그 컴포넌트 추가 | `components/blog/` 디렉토리 내 배치 |

---

## Git 워크플로우 규칙

- **커밋 메시지**: 한국어 필수 (예: `feat: 블로그 포스트 상세 페이지 추가`)
- **브랜치명**: `feature/기능명` 형식 (예: `feature/blog-category-filter`)
- **커밋 전**: `npm run lint` 실행 필수, 린트 오류 해결 후 커밋
- **커밋 단위**: 기능 단위로 작게 분리

---

## AI 결정 기준

### 컴포넌트 위치 결정 트리

```
새 컴포넌트 추가 시:
├── Notion 블록 렌더링? → components/blog/ 또는 lib/notion-renderer.tsx
├── 블로그 목록·카드 UI? → components/blog/
├── 공통 UI (로딩, 에러)? → components/common/
├── 레이아웃 (네비, 푸터)? → components/layout/
├── shadcn 기반 UI? → npx shadcn add로 추가 후 components/ui/ 사용
└── 폼? → components/forms/ + lib/validations/ Zod 스키마
```

### 타입 정의 위치

- **공유 타입** (여러 파일에서 사용): `types/index.ts`
- **파일 로컬 타입** (단일 파일만 사용): 해당 파일 내 정의 가능

### Notion 데이터 fetch 위치

- **항상 Server Component에서 fetch** — Client Component에서 Notion API 직접 호출 금지
- 필요시 API Route (`app/api/`) 경유하되, 보안상 서버에서만 처리

---

## 금지 사항

- `components/ui/` 직접 수정 금지 — shadcn CLI로만 관리
- `tailwind.config.ts` 생성 금지 — Tailwind v4는 `app/globals.css`에서 설정
- Client Component에서 Notion API (`@notionhq/client`) 직접 import 금지
- `lib/constants/site-config.ts` 외 파일에 사이트 메타데이터 하드코딩 금지
- `types/index.ts` 외 파일에 공유 타입 중복 정의 금지
- 린트 오류 있는 상태로 커밋 금지
- 환경변수 값을 코드에 하드코딩 금지
- 주석을 영어로 작성 금지 (한국어 필수)
- 커밋 메시지를 영어로 작성 금지 (한국어 필수)
