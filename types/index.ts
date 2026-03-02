// 앱 전역 타입 정의
// 컴포넌트 간 공유 타입을 단일 파일에서 관리하여 일관성 유지

// 네비게이션 메뉴 항목 타입
export interface NavItem {
  label: string
  href: string
  // 외부 링크 여부 — 외부 링크는 새 탭으로 열림
  external?: boolean
}

// 푸터 링크 그룹 타입
export interface FooterLinkGroup {
  group: string
  links: NavItem[]
}

// 사이트 전체 설정 타입 — lib/constants/site-config.ts에서 구현
export interface SiteConfig {
  name: string
  description: string
  url: string
  navLinks: NavItem[]
  footerLinks: FooterLinkGroup[]
  socialLinks: {
    github?: string
    twitter?: string
    linkedin?: string
  }
}

// 로딩 스피너 표시 방식
// inline: 컨텐츠 영역 내 인라인 표시
// fullscreen: 전체 화면 오버레이로 표시
export type SpinnerVariant = "inline" | "fullscreen"

// Notion 데이터베이스에서 가져오는 블로그 글 타입
// Notion 데이터베이스 속성과 1:1 대응
export interface Post {
  // Notion 페이지 ID — slug로 활용 (URL 안전 형태)
  id: string
  // Title 속성 (title 타입)
  title: string
  // Category 속성 (select 타입) — 카테고리 필터링에 사용
  category: string
  // Tags 속성 (multi_select 타입) — 배열로 관리
  tags: string[]
  // Published 속성 (date 타입) — ISO 8601 문자열
  publishedAt: string
  // Status 속성 (select 타입) — "초안" | "발행됨"
  status: "초안" | "발행됨"
}

// 글 상세 페이지에서 사용하는 이전/다음 글 네비게이션 타입
export interface PostNavigation {
  prev: Pick<Post, "id" | "title"> | null
  next: Pick<Post, "id" | "title"> | null
}

// Notion 블록 렌더링을 위한 공통 블록 타입
// @notionhq/client의 BlockObjectResponse를 래핑하여 렌더러에서 활용
export type NotionBlockType =
  | "paragraph"
  | "heading_1"
  | "heading_2"
  | "heading_3"
  | "bulleted_list_item"
  | "numbered_list_item"
  | "code"
  | "image"
  | "quote"
  | "divider"
  | "callout"
  | "toggle"
