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

// DataTable 컬럼 정의 타입
// TData 제네릭으로 어떤 데이터 구조도 타입 안전하게 지원
export interface TableColumn<TData> {
  // 컬럼 고유 식별자 (정렬 키로도 사용)
  key: keyof TData | string
  // 헤더에 표시될 텍스트
  header: string
  // 데이터를 렌더링하는 커스텀 함수 (선택적 — 없으면 raw 값 표시)
  cell?: (row: TData) => React.ReactNode
  // 정렬 가능 여부
  sortable?: boolean
}
