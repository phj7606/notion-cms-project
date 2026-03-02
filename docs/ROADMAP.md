# 개인 개발 블로그 개발 로드맵

> Notion을 CMS로 활용한 개인 기술 블로그 — Next.js 15 + TypeScript + Tailwind CSS v4

---

## 프로젝트 개요

### 비전 및 목표

Notion을 CMS로 활용하여, 글 작성부터 발행까지 별도 배포 없이 블로그를 운영할 수 있는 개인 기술 블로그를 구축한다. 개발자가 익숙한 Notion 환경에서 콘텐츠를 관리하고, 독자에게는 빠르고 접근성 높은 웹 경험을 제공한다.

### 핵심 성공 지표 (KPI)

| 지표 | 기준 | 측정 방법 |
|------|------|----------|
| 페이지 로딩 성능 | LCP 2.5초 이하 | Core Web Vitals (Vercel Analytics) |
| SEO | 각 페이지 고유 title + meta description 적용 | 크롬 개발자도구 / Lighthouse |
| 접근성 | Lighthouse 접근성 점수 90점 이상 | Lighthouse 감사 |
| 콘텐츠 반영 속도 | Notion 발행 후 블로그 반영 즉시 확인 가능 | 수동 확인 |

### 대상 사용자

기술 블로그를 운영하려는 개발자. Notion으로 글을 작성하고 Next.js 기반 블로그에 자동 반영되는 환경을 원하는 사람.

---

## 기술 아키텍처 결정 사항 (ADR)

### ADR-001: Notion을 CMS로 채택

- **결정**: 별도 헤드리스 CMS(Contentful, Sanity 등) 대신 Notion API 사용
- **근거**: 무료 플랜 API 지원, 익숙한 편집 환경, 추가 비용 없음
- **트레이드오프**: Notion API 응답 속도에 의존, 복잡한 쿼리 제한 있음

### ADR-002: Next.js 페이지 ID를 slug로 사용

- **결정**: Notion 페이지 ID(`page.id`)를 URL slug로 직접 활용
- **근거**: 별도 slug 필드 관리 불필요, 고유성 자동 보장
- **트레이드오프**: URL이 사람이 읽기 어려운 UUID 형태 (예: `/blog/abc123-...`)
- **구현 위치**: `lib/notion.ts` — `mapPageToPost()` 함수

### ADR-003: SSG(정적 사이트 생성) 전략 채택

- **결정**: `generateStaticParams()`로 빌드 시점에 모든 글·카테고리 페이지 정적 생성
- **근거**: CDN 캐싱으로 LCP 최소화, Notion API 호출 횟수 절감
- **트레이드오프**: 새 글 발행 후 반영하려면 재빌드(또는 ISR 설정) 필요
- **구현 위치**: `app/blog/[slug]/page.tsx`, `app/category/[category]/page.tsx`

### ADR-004: Notion 클라이언트 팩토리 패턴

- **결정**: 모듈 레벨이 아닌 함수 호출 시점에 Notion 클라이언트 생성
- **근거**: 빌드 단계에서 환경변수 부재 시 빌드 실패 방지 (런타임 검증)
- **구현 위치**: `lib/notion.ts` — `getNotionClient()` 함수

### ADR-005: Server Component 우선 전략

- **결정**: 기본적으로 Server Component 유지, 인터랙션이 필요한 경우만 `"use client"` 선언
- **근거**: Notion API 키 클라이언트 노출 방지, 초기 렌더링 성능 최적화
- **예외 컴포넌트**: `SearchBar` — URL searchParams 읽기 위해 Client Component

### 아키텍처 다이어그램

```
[사용자 브라우저]
      |
      | HTTP 요청
      v
[Vercel Edge / CDN]
      |
      | (정적 파일 캐시 히트 시 즉시 반환)
      v
[Next.js App Router]
      |
      +-- app/page.tsx                    (Server Component, SSR)
      +-- app/blog/[slug]/page.tsx        (Server Component, SSG)
      +-- app/category/[cat]/page.tsx     (Server Component, SSG)
      |
      | 서버 사이드에서만 호출 (API 키 노출 없음)
      v
[lib/notion.ts]
      |
      v
[Notion API] <-- NOTION_API_KEY (환경변수, 서버 전용)
      |
      v
[Notion Database] (블로그 글 데이터)
```

---

## 개발 페이즈

### Phase 1: 환경 설정 및 Notion 연동 기반 구축

**기간**: 0.5일 (4시간)
**목표**: Notion API 연결 환경을 완성하고 데이터 fetch가 동작하는 상태로 만든다.
**완료 기준**:
- `npm run dev` 실행 시 빌드 에러 없음
- `.env.local` 설정 후 `getPosts()` 호출 시 글 목록 반환 확인
- `lib/notion.ts` 타입 에러 없음

#### Epic 1-A: 패키지 설치 및 환경변수 설정

- [x] `@notionhq/client` 패키지 설치 확인 (`package.json` 의존성 등록 완료)
- [ ] `.env.local` 파일 생성 및 `NOTION_API_KEY`, `NOTION_DATABASE_ID` 변수 추가
  - 참고: `.env.local`은 `.gitignore`에 포함되어 있어야 함 (API 키 노출 방지)
- [x] `lib/notion.ts` — Notion 클라이언트 팩토리 함수 `getNotionClient()` 구현 완료
- [x] `lib/notion.ts` — 환경변수 검증 함수 `getDatabaseId()` 구현 완료

#### Epic 1-B: Notion 데이터베이스 설정 (Notion 워크스페이스 작업)

- [ ] Notion에서 블로그용 데이터베이스 생성
- [ ] 아래 필드 스키마에 따라 속성(Property) 추가

  | 필드명 | Notion 타입 | 필수 여부 |
  |--------|------------|---------|
  | `Title` | title | 필수 |
  | `Category` | select | 필수 |
  | `Tags` | multi_select | 선택 |
  | `Published` | date | 필수 |
  | `Status` | select (`초안` / `발행됨`) | 필수 |

- [ ] Notion Integration 생성: https://www.notion.so/my-integrations
- [ ] 생성된 Integration을 데이터베이스 페이지에 연결 (Share 메뉴 → Connections)
- [ ] 테스트 글 2~3개 작성 후 `Status = 발행됨` 으로 설정
- [ ] `.env.local`에 `NOTION_DATABASE_ID` 값 입력

---

### Phase 2: 글 목록 페이지 구현

**기간**: 1일 (8시간)
**목표**: 홈 페이지(`/`)에서 발행된 글을 카드 형태로 목록을 표시한다.
**완료 기준**:
- 홈 페이지 접속 시 Notion에서 발행된 글 목록 렌더링
- 각 카드에 제목, 카테고리 배지, 발행일, 태그 표시
- 초안 글은 목록에서 제외 확인
- 반응형 그리드 레이아웃 (모바일 1열 / 데스크톱 2열 이상)

#### Epic 2-A: Notion API 데이터 조회 함수

- [x] `lib/notion.ts` — `getPosts()`: `Status = 발행됨` 필터 + Published 내림차순 정렬
- [x] `lib/notion.ts` — `mapPageToPost()`: Notion 페이지 응답 → `Post` 타입 변환
- [x] `types/index.ts` — `Post` 인터페이스 정의 (`id`, `title`, `category`, `tags`, `publishedAt`, `status`)

#### Epic 2-B: 글 목록 UI 컴포넌트

- [x] `components/blog/post-card.tsx` — `PostCard` 컴포넌트
  - shadcn/ui `Card`, `Badge` 컴포넌트 활용
  - `date-fns` 라이브러리로 날짜 포맷팅 (`yyyy년 M월 d일`, 한국어 로케일)
  - hover 상태: 카드 테두리 강조 + 제목 primary 색상 전환
- [x] `components/blog/post-list.tsx` — `PostList` 컴포넌트
  - 글 배열을 그리드로 렌더링
  - 빈 목록 시 `emptyMessage` prop으로 안내 메시지 표시
- [x] `components/blog/search-bar.tsx` — `SearchBar` 컴포넌트
  - `"use client"` — URL searchParams 읽기 위해 Client Component
  - `useSearchParams` + `useRouter`로 URL 쿼리 파라미터(`?query=`) 업데이트

#### Epic 2-C: 홈 페이지 조립

- [x] `app/page.tsx` — Server Component로 `getPosts()` 호출 및 글 목록 렌더링
- [x] `app/page.tsx` — `searchParams`로 검색어 수신 후 제목/태그/카테고리 기준 필터링
- [x] `app/page.tsx` — `generateMetadata()`로 홈 페이지 SEO 메타데이터 설정

---

### Phase 3: 글 상세 페이지 구현

**기간**: 1.5일 (12시간)
**목표**: `/blog/[slug]` 경로에서 Notion 페이지 블록을 렌더링한 글 상세 페이지를 표시한다.
**완료 기준**:
- Notion 글 본문(paragraph, heading, code, image, quote 등) 정상 렌더링
- 이전/다음 글 네비게이션 동작
- `generateStaticParams()`로 SSG 적용 확인 (빌드 시 정적 페이지 생성)
- 존재하지 않는 slug 접근 시 404 처리

#### Epic 3-A: Notion 블록 조회 함수

- [x] `lib/notion.ts` — `getPostById(id)`: Notion 페이지 메타데이터 조회
- [x] `lib/notion.ts` — `getPageBlocks(pageId)`: 페이지 블록 목록 조회 (최대 100개)
- [x] `lib/notion.ts` — `getAllPostIds()`: SSG `generateStaticParams()` 용 ID 목록 조회
- [x] `types/index.ts` — `NotionBlockType` 유니온 타입 정의
- [x] `types/index.ts` — `PostNavigation` 인터페이스 정의 (이전/다음 글)

#### Epic 3-B: Notion 블록 렌더러 구현

- [x] `lib/notion-renderer.tsx` — `renderBlock()`: 블록 타입별 JSX 변환
  - 지원 블록: `paragraph`, `heading_1/2/3`, `bulleted_list_item`, `numbered_list_item`, `code`, `image`, `quote`, `divider`, `callout`
  - `renderRichText()`: bold, italic, strikethrough, underline, code, 링크 인라인 스타일 처리
- [x] `lib/notion-renderer.tsx` — `renderBlocks()`: 연속 목록 항목을 `ul`/`ol`로 자동 그루핑
- [x] `components/blog/notion-block.tsx` — `NotionBlock` 컴포넌트: 블록 배열을 받아 렌더러 호출

#### Epic 3-C: 글 상세 페이지 조립

- [x] `app/blog/[slug]/page.tsx` — `generateStaticParams()`: 빌드 시 모든 글 ID로 정적 페이지 생성
- [x] `app/blog/[slug]/page.tsx` — `generateMetadata()`: 글 제목·카테고리 기반 동적 SEO 메타데이터
- [x] `app/blog/[slug]/page.tsx` — 글 메타데이터 + 블록 + 전체 글 목록 병렬 fetch (`Promise.all`)
- [x] `app/blog/[slug]/page.tsx` — 이전/다음 글 네비게이션 계산 및 렌더링
- [x] `app/blog/[slug]/page.tsx` — 존재하지 않는 slug 시 `notFound()` 호출

---

### Phase 4: 카테고리 페이지 구현

**기간**: 0.5일 (4시간)
**목표**: `/category/[category]` 경로에서 선택한 카테고리의 글만 필터링하여 표시한다.
**완료 기준**:
- 특정 카테고리 글만 목록에 표시
- `generateStaticParams()`로 모든 카테고리 페이지 SSG 적용
- 카테고리명이 한글/특수문자 포함 시 URL 인코딩 처리 정상 동작

#### Epic 4-A: 카테고리 데이터 조회 함수

- [x] `lib/notion.ts` — `getPostsByCategory(category)`: 카테고리 + 발행됨 AND 필터
- [x] `lib/notion.ts` — `getAllCategories()`: 발행된 글에서 카테고리 추출 후 중복 제거

#### Epic 4-B: 카테고리 페이지 조립

- [x] `app/category/[category]/page.tsx` — `generateStaticParams()`: 모든 카테고리 경로 생성
- [x] `app/category/[category]/page.tsx` — `generateMetadata()`: 카테고리별 SEO 메타데이터
- [x] `app/category/[category]/page.tsx` — URL 디코딩 후 카테고리 필터링 글 목록 표시

---

### Phase 5: 스타일링, SEO 및 Vercel 배포

**기간**: 1일 (8시간)
**목표**: 사용자에게 일관되고 완성도 있는 UI를 제공하고, Vercel에 배포하여 실제 운영 환경을 구성한다.
**완료 기준**:
- Lighthouse 성능 점수 80점 이상, 접근성 점수 90점 이상
- Vercel 배포 URL 접근 시 정상 동작
- 환경변수 Vercel 프로젝트에 등록 완료
- 각 페이지 고유 `title`, `meta description` 확인

#### Epic 5-A: UI 완성도 개선

- [ ] `components/layout/navbar.tsx` — 블로그 타이틀·네비게이션 링크 최종 확인
  - `lib/constants/site-config.ts`의 `navLinks` 활용
- [ ] `components/layout/footer.tsx` — 푸터 링크·소셜 링크 최종 확인
  - `lib/constants/site-config.ts`의 `footerLinks`, `socialLinks` 활용
- [ ] `lib/constants/site-config.ts` — 실제 사이트 URL, 이름, 설명, GitHub 링크 업데이트
- [ ] 모바일 반응형 레이아웃 최종 검수 (375px, 768px, 1280px 기준)
- [ ] 시맨틱 HTML 태그 검토: `<article>`, `<header>`, `<main>`, `<nav>`, `<time>` 사용 확인
- [ ] 이미지 `alt` 텍스트 누락 여부 확인 (`lib/notion-renderer.tsx` 이미지 블록)

#### Epic 5-B: SEO 최적화

- [ ] `app/layout.tsx` — 전역 메타데이터 (`title.template`, `description`) 설정 확인
- [ ] `app/blog/[slug]/page.tsx` — OG(Open Graph) 메타태그 추가
  ```typescript
  // generateMetadata 내 openGraph 필드 추가 예시
  openGraph: {
    title: post.title,
    description: `${post.category} — ${post.tags.join(", ")}`,
    type: "article",
    publishedTime: post.publishedAt,
  }
  ```
- [ ] `app/robots.ts` 파일 생성 (크롤러 허용 설정)
- [ ] `app/sitemap.ts` 파일 생성 (모든 글·카테고리 URL 포함)
  ```typescript
  // getAllPostIds(), getAllCategories() 활용
  export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const postIds = await getAllPostIds()
    const categories = await getAllCategories()
    // ...
  }
  ```

#### Epic 5-C: Vercel 배포

- [ ] `npm run build` 로컬 빌드 성공 확인 (에러 없음)
- [ ] `npm run lint` 통과 확인
- [ ] GitHub 저장소에 코드 push
- [ ] Vercel 프로젝트 생성 및 GitHub 저장소 연결
- [ ] Vercel 환경변수 등록
  - `NOTION_API_KEY` — Notion Integration 시크릿 키
  - `NOTION_DATABASE_ID` — 블로그 데이터베이스 ID
- [ ] 배포 완료 후 프로덕션 URL에서 글 목록·상세·카테고리 페이지 동작 검증
- [ ] Vercel Analytics 또는 Lighthouse CI로 Core Web Vitals 측정

---

## Post-MVP 기능 (이후 단계)

MVP 완성 후 우선순위에 따라 순차적으로 구현할 기능 목록이다.

### P3: 사용자 경험 향상 (중요도 높음)

| 기능 | 설명 | 예상 소요 |
|------|------|----------|
| 다크 모드 전환 | `next-themes`(이미 설치됨) 활용, ThemeToggle 버튼 Navbar에 추가 | 0.5일 |
| 검색 고도화 | 현재 URL searchParams 기반에 디바운스 적용, 검색 결과 키워드 하이라이팅 | 0.5일 |
| 이미지 최적화 | `next/image` 전환 (현재 `img` 태그 사용). Notion 외부 이미지 도메인을 `next.config.ts`에 등록 필요 | 0.5일 |
| 카테고리 네비게이션 UI | 사이드바 또는 탭 형태로 카테고리 간 전환 UI 개선 | 1일 |

### P4: 콘텐츠 기능 확장 (중요도 보통)

| 기능 | 설명 | 예상 소요 |
|------|------|----------|
| 태그 페이지 | `/tag/[tag]` 경로 추가, `lib/notion.ts`에 `getPostsByTag()` 함수 구현 | 1일 |
| RSS 피드 | `app/feed.xml/route.ts` 생성, `rss` 패키지 활용 | 0.5일 |
| OG 이미지 자동 생성 | `@vercel/og` 활용, 글 제목·카테고리 기반 이미지 동적 생성 | 1일 |
| 코드 블록 신택스 하이라이팅 | `shiki` 또는 `highlight.js` 연동, `lib/notion-renderer.tsx` `code` 블록 개선 | 1일 |
| ISR 적용 | `revalidate` 설정으로 재빌드 없이 새 글 자동 반영 | 0.5일 |

### P5: 확장 기능 (중요도 낮음)

| 기능 | 설명 | 예상 소요 |
|------|------|----------|
| 댓글 기능 | `giscus`(GitHub Discussions 기반) 연동, Client Component로 구현 | 1일 |
| 조회수 추적 | Vercel KV 또는 Supabase로 페이지별 조회수 저장 | 1.5일 |
| 페이지네이션 | 글 목록 페이지 분할, Notion API `start_cursor` 활용 | 1일 |

---

## 리스크 및 의존성

### 기술적 리스크

| 리스크 | 영향도 | 발생 가능성 | 완화 전략 |
|--------|--------|------------|----------|
| Notion API 응답 지연 | 높음 | 보통 | SSG로 빌드 시 캐싱, 프로덕션에서 Notion API 직접 호출 최소화 |
| Notion 파일 업로드 이미지 URL 만료 | 보통 | 높음 | Notion 업로드 이미지는 1시간 후 URL 만료. 외부 이미지 URL(Imgur, CDN) 사용 권장 |
| Notion API Rate Limit | 보통 | 낮음 | 빌드 병렬 요청 최소화, `page_size` 최대화하여 API 호출 횟수 절감 |
| 지원하지 않는 Notion 블록 타입 | 낮음 | 보통 | `default: return null`로 조용히 무시. 추후 블록 추가 확장 가능한 switch 구조 |
| SSG와 새 글 발행 시차 | 보통 | 높음 | 재빌드로 해결 (단기), ISR `revalidate` 설정으로 해결 (장기) |

### 외부 의존성

| 의존성 | 용도 | 대응 방안 |
|--------|------|----------|
| Notion API | 콘텐츠 조회 | SSG로 빌드 시 정적 생성하여 Notion API 다운 시에도 서비스 지속 |
| Vercel | 배포·호스팅 | 환경변수는 Vercel 대시보드에서 관리 |
| `@notionhq/client` v2.2.15 | Notion API SDK | Breaking change 발생 시 `lib/notion.ts`만 수정 |

### 알려진 제약사항

- **Notion 파일 이미지 URL 만료**: Notion에 직접 업로드한 이미지는 서명된 임시 URL을 사용하여 약 1시간 후 만료된다. 글 작성 시 외부 이미지 URL(Imgur, CDN 등) 사용을 권장한다.
- **SSG와 새 글 발행**: `generateStaticParams()` 기반 SSG에서 새 글을 Notion에 발행해도 재빌드 전까지 블로그에 반영되지 않는다. Post-MVP에서 ISR(`revalidate`) 도입으로 해결 예정.
- **블록 100개 제한**: `getPageBlocks()`가 최대 100개 블록을 조회한다. 매우 긴 글의 경우 Notion API 페이지네이션(`start_cursor`) 처리가 필요하다.

---

## 우선순위 매트릭스

| 기능 | 중요도 | 긴급도 | 복잡도 | 우선순위 | MVP 포함 |
|------|--------|--------|--------|---------|---------|
| Notion API 연동 | 최상 | 최상 | 보통 | P0 | O |
| 글 목록 페이지 | 최상 | 최상 | 낮음 | P0 | O |
| 글 상세 페이지 | 최상 | 최상 | 높음 | P0 | O |
| 기본 스타일링 | 높음 | 높음 | 낮음 | P1 | O |
| 반응형 디자인 | 높음 | 높음 | 낮음 | P1 | O |
| SEO 메타데이터 | 높음 | 높음 | 낮음 | P1 | O |
| Vercel 배포 | 높음 | 높음 | 낮음 | P1 | O |
| 카테고리 페이지 | 보통 | 보통 | 낮음 | P2 | O |
| 다크 모드 | 보통 | 낮음 | 낮음 | P3 | X |
| 검색 기능 고도화 | 보통 | 낮음 | 보통 | P3 | X |
| ISR 적용 | 높음 | 낮음 | 낮음 | P3 | X |
| 코드 신택스 하이라이팅 | 보통 | 낮음 | 보통 | P4 | X |
| RSS 피드 | 낮음 | 낮음 | 낮음 | P4 | X |
| OG 이미지 자동 생성 | 낮음 | 낮음 | 높음 | P4 | X |
| 댓글 기능 | 낮음 | 낮음 | 보통 | P5 | X |

---

## 마일스톤 요약

| # | 마일스톤 | 목표일 | 주요 산출물 | 상태 |
|---|---------|--------|------------|------|
| M1 | 환경 설정 및 Notion 연동 완료 | 2026-02-28 | `.env.local`, Notion 데이터베이스 구성, `lib/notion.ts` | 진행 중 |
| M2 | 글 목록 페이지 완성 | 2026-03-01 | `app/page.tsx`, `components/blog/post-card.tsx`, `components/blog/post-list.tsx`, `components/blog/search-bar.tsx` | 완료 |
| M3 | 글 상세 페이지 완성 | 2026-03-02 | `app/blog/[slug]/page.tsx`, `lib/notion-renderer.tsx`, `components/blog/notion-block.tsx` | 완료 |
| M4 | 카테고리 페이지 완성 | 2026-03-02 | `app/category/[category]/page.tsx` | 완료 |
| M5 | MVP 배포 완료 | 2026-03-03 | Vercel 배포 URL, `app/sitemap.ts`, `app/robots.ts`, SEO 메타데이터 | 대기 |
| M6 | Post-MVP: 다크 모드 + 이미지 최적화 | 미정 | ThemeToggle 컴포넌트, `next/image` 적용 | 예정 |
| M7 | Post-MVP: 태그 페이지 + RSS + ISR | 미정 | `/tag/[tag]`, `feed.xml`, `revalidate` 설정 | 예정 |

---

## 현재 구현 현황

> 2026-02-28 기준 코드 분석 결과

### 완료된 항목 (코드 구현 완료)

- [x] `@notionhq/client` 패키지 설치 (`package.json` 확인)
- [x] `lib/notion.ts` — Notion 클라이언트 초기화, `getPosts()`, `getPostsByCategory()`, `getPostById()`, `getPageBlocks()`, `getAllPostIds()`, `getAllCategories()` 전 함수 구현
- [x] `lib/notion-renderer.tsx` — `renderBlock()`, `renderRichText()`, `renderBlocks()` 구현 (10개 블록 타입 지원)
- [x] `types/index.ts` — `Post`, `PostNavigation`, `NotionBlockType` 타입 정의
- [x] `components/blog/post-card.tsx` — `PostCard` 컴포넌트 (shadcn/ui Card, Badge 활용)
- [x] `components/blog/post-list.tsx` — `PostList` 컴포넌트 (빈 상태 처리 포함)
- [x] `components/blog/search-bar.tsx` — `SearchBar` 컴포넌트 (Client Component, URL searchParams 연동)
- [x] `components/blog/notion-block.tsx` — `NotionBlock` 컴포넌트
- [x] `app/page.tsx` — 홈 페이지 (SSR, 검색 필터링, SEO 메타데이터)
- [x] `app/blog/[slug]/page.tsx` — 글 상세 페이지 (SSG, 이전/다음 네비게이션, 404 처리)
- [x] `app/category/[category]/page.tsx` — 카테고리 페이지 (SSG, URL 인코딩 처리)
- [x] `lib/constants/site-config.ts` — 블로그 기본 메타데이터 설정

### 미완료 항목 (Phase 1, 5 대상)

- [ ] `.env.local` — Notion API 키 및 데이터베이스 ID 실제 값 입력
- [ ] Notion 워크스페이스 — 데이터베이스 생성 및 Integration 연결
- [ ] `app/sitemap.ts` — 사이트맵 생성 파일
- [ ] `app/robots.ts` — 크롤러 설정 파일
- [ ] `app/blog/[slug]/page.tsx` — OG(Open Graph) 메타태그 추가
- [ ] `lib/constants/site-config.ts` — 실제 URL·GitHub 링크로 업데이트
- [ ] Vercel 배포 및 환경변수 등록
- [ ] Core Web Vitals 측정 및 목표값 달성 확인

---

## 미결 사항 및 가정

### 명확화 필요 항목

- **⚠️ 명확화 필요**: 글이 100개 이상인 경우 `getPageBlocks()` 페이지네이션 처리 방식 결정 필요. 현재 최대 100개 블록만 조회함.
- **⚠️ 명확화 필요**: ISR 적용 여부 및 `revalidate` 주기 결정 필요. 현재 순수 SSG이므로 새 글 발행 후 재빌드 필요.
- **⚠️ 명확화 필요**: Notion 업로드 이미지 URL 만료 문제 해결 방안 (S3 프록시 또는 외부 이미지 사용 정책 수립).

### 가정사항

- **가정**: Notion 페이지 ID를 URL slug로 사용하는 것을 허용함. UUID 형태의 URL(`/blog/abc123-...`)을 운영상 수용함.
- **가정**: 댓글 기능은 MVP 범위에 포함하지 않음. 독자 피드백은 소셜 링크(GitHub)를 통해 수렴함.
- **가정**: 블로그 언어는 한국어 단일 언어로 운영함. 다국어 지원은 현재 범위 외.

---

## 변경 이력

| 날짜 | 버전 | 변경 내용 | 작성자 |
|------|------|----------|--------|
| 2026-02-28 | 1.0.0 | 최초 로드맵 작성. PRD v1.0 기반, 현재 코드 구현 상태 반영 | PRD-to-Roadmap Agent |
