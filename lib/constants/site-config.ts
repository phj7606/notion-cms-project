// 사이트 전반의 메타데이터와 링크 구조를 단일 출처로 관리
// 모든 레이아웃 컴포넌트(Navbar, Footer)가 이 파일을 참조하므로
// 변경이 필요할 때 이 파일만 수정하면 전체 반영 가능
import type { SiteConfig } from "@/types"

export const siteConfig: SiteConfig = {
  name: "StarterKit",
  description:
    "Next.js 15 + TypeScript + Tailwind CSS v4 + ShadcnUI로 구축된 모던 웹 스타터킷",
  url: "https://example.com",

  // 상단 네비게이션 링크 — Navbar에서 직접 참조
  // "기능"/"가격" 앵커 링크는 푸터에서만 노출 (헤더에는 불필요)
  navLinks: [
    { label: "홈", href: "/" },
    { label: "대시보드", href: "/dashboard" },
  ],

  // 푸터 링크 그룹 — Footer에서 직접 참조
  footerLinks: [
    {
      group: "제품",
      links: [
        { label: "기능", href: "/#features" },
        { label: "가격", href: "/#pricing" },
        { label: "로드맵", href: "/roadmap" },
      ],
    },
    {
      group: "리소스",
      links: [
        { label: "문서", href: "/docs" },
        { label: "블로그", href: "/blog" },
        { label: "지원", href: "/support" },
      ],
    },
    {
      group: "회사",
      links: [
        { label: "소개", href: "/about" },
        { label: "채용", href: "/careers" },
        { label: "개인정보처리방침", href: "/privacy" },
      ],
    },
  ],

  // 소셜 링크 — Footer 소셜 아이콘에서 참조
  socialLinks: {
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
}
