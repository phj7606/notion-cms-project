# PRD: 개인 개발 블로그

> Notion을 CMS로 활용한 개인 기술 블로그

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 프로젝트명 | 개인 개발 블로그 |
| 목적 | Notion을 CMS로 활용한 개인 기술 블로그 |
| 대상 사용자 | 기술 블로그를 운영하려는 개발자 |
| 배포 환경 | Vercel |

### CMS로 Notion을 선택한 이유

- Notion에서 글을 작성하면 별도 배포 없이 블로그에 자동 반영
- 비개발자도 익숙한 Notion UI로 콘텐츠 관리 가능
- 마크다운, 이미지, 코드 블록 등 다양한 블록 타입 기본 지원
- 무료 플랜으로도 API 접근 가능

---

## 2. 주요 기능

| # | 기능 | 설명 |
|---|------|------|
| 1 | 글 목록 조회 | Notion 데이터베이스에서 발행된 글 목록을 가져와 표시 |
| 2 | 글 상세 페이지 | 개별 글의 Notion 페이지 콘텐츠를 렌더링하여 표시 |
| 3 | 카테고리 필터링 | 카테고리(select)별로 글 목록을 필터링 |
| 4 | 검색 기능 | 제목 기반 클라이언트 사이드 검색 |
| 5 | 반응형 디자인 | 모바일/태블릿/데스크톱 모든 해상도 대응 |

---

## 3. 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | Next.js 15, TypeScript |
| CMS | Notion API (`@notionhq/client`) |
| Styling | Tailwind CSS, shadcn/ui |
| Icons | Lucide React |
| Deployment | Vercel |

---

## 4. Notion 데이터베이스 구조

블로그 글을 관리할 Notion 데이터베이스의 필드 정의.

| 필드명 | 타입 | 설명 | 필수 여부 |
|--------|------|------|-----------|
| `Title` | `title` | 글 제목 | 필수 |
| `Category` | `select` | 글 카테고리 (예: React, TypeScript, DevOps) | 필수 |
| `Tags` | `multi_select` | 세부 태그 목록 | 선택 |
| `Published` | `date` | 발행일 | 필수 |
| `Status` | `select` | 글 상태 (`초안` / `발행됨`) | 필수 |
| `Content` | page content | 실제 본문 (Notion 페이지 블록) | 필수 |

> **API 필터 조건**: `Status = 발행됨`인 글만 외부에 노출

---

## 5. 화면 구성

### 5-1. 홈 (`/`)

- 최근 발행된 글 목록을 카드 형태로 표시
- 각 카드: 제목, 카테고리 배지, 발행일, 태그
- 상단 검색바로 제목 검색 가능

### 5-2. 글 상세 (`/blog/[slug]`)

- Notion 페이지 블록을 렌더링하여 본문 표시
- 제목, 카테고리, 발행일, 태그 표시
- 이전/다음 글 네비게이션

### 5-3. 카테고리 (`/category/[category]`)

- 선택한 카테고리에 해당하는 글 목록 표시
- 사이드바 또는 탭으로 카테고리 전환

---

## 6. MVP 범위

MVP(Minimum Viable Product)에 포함할 최소 기능 정의.

- [x] Notion API 연동 및 글 목록 조회
- [x] 글 목록 페이지 (`/`)
- [x] 글 상세 페이지 (`/blog/[slug]`)
- [x] 기본 스타일링 (Tailwind CSS + shadcn/ui)
- [x] 반응형 디자인

**MVP 제외 항목** (이후 단계에서 구현):

- 댓글 기능
- RSS 피드
- 다크 모드 전환
- 카테고리/태그 페이지
- 검색 기능 (클라이언트 사이드)
- OG 이미지 자동 생성

---

## 7. 구현 단계

```
1단계 → 2단계 → 3단계 → 4단계 → 5단계
환경설정   DB생성   목록페이지  상세페이지  스타일·최적화
```

### 1단계: Notion API 패키지 설치 및 환경 설정

```bash
npm install @notionhq/client
```

- `.env.local`에 `NOTION_API_KEY`, `NOTION_DATABASE_ID` 설정
- `lib/notion.ts`에 Notion 클라이언트 초기화 코드 작성

### 2단계: Notion 데이터베이스 생성 및 API 키 설정

- Notion에서 블로그용 데이터베이스 생성
- 필드 정의 (Title, Category, Tags, Published, Status)
- Notion Integration 생성 후 API 키 발급
- 데이터베이스에 Integration 연결

### 3단계: 글 목록 페이지 구현

- `lib/notion.ts`: `getPosts()` 함수 — `Status = 발행됨` 필터 적용
- `app/page.tsx`: Server Component로 글 목록 fetch 및 렌더링
- `components/PostCard.tsx`: 글 카드 UI 컴포넌트

### 4단계: 글 상세 페이지 구현

- `lib/notion.ts`: `getPostBySlug()`, `getPageBlocks()` 함수
- `app/blog/[slug]/page.tsx`: 동적 라우트 상세 페이지
- Notion 블록 타입별 렌더링 (paragraph, heading, code, image 등)
- `generateStaticParams()`로 SSG 적용

### 5단계: 스타일링 및 최적화

- shadcn/ui 컴포넌트로 일관된 UI 구성
- `next/image`로 이미지 최적화
- 메타데이터(`generateMetadata`) 설정으로 SEO 대응
- Vercel 배포 및 환경 변수 등록

---

## 8. 비기능 요구사항

| 항목 | 기준 |
|------|------|
| 성능 | LCP 2.5초 이하 (Core Web Vitals 기준) |
| SEO | 각 페이지 고유 `<title>`, `<meta description>` 설정 |
| 접근성 | 시맨틱 HTML 태그 사용, 이미지 alt 텍스트 필수 |
| 보안 | Notion API 키는 서버 사이드에서만 사용 (클라이언트 노출 금지) |

---

## 9. 디렉토리 구조 (예상)

```
app/
├── page.tsx                  # 홈 (글 목록)
├── blog/
│   └── [slug]/
│       └── page.tsx          # 글 상세
└── category/
    └── [category]/
        └── page.tsx          # 카테고리별 목록

lib/
├── notion.ts                 # Notion API 클라이언트 및 헬퍼 함수
└── notion-renderer.tsx       # Notion 블록 → JSX 변환

components/
├── PostCard.tsx              # 글 목록 카드
├── PostList.tsx              # 카드 그리드 래퍼
└── NotionBlock.tsx           # 블록 타입별 렌더러
```

---

*최종 수정일: 2026-02-27*
