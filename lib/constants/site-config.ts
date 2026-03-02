// 사이트 전반의 메타데이터와 링크 구조를 단일 출처로 관리
// 모든 레이아웃 컴포넌트(Navbar, Footer)가 이 파일을 참조하므로
// 변경이 필요할 때 이 파일만 수정하면 전체 반영 가능
import type { SiteConfig } from "@/types"

export const siteConfig: SiteConfig = {
  name: "개발 블로그",
  description:
    "Notion을 CMS로 활용한 개인 기술 블로그 — 개발 경험과 인사이트를 공유합니다.",
  url: "https://example.com",

  // 상단 네비게이션 링크 — Navbar에서 직접 참조
  navLinks: [
    { label: "홈", href: "/" },
    { label: "카테고리", href: "/category" },
  ],

  // 푸터 링크 그룹 — Footer에서 직접 참조
  footerLinks: [
    {
      group: "카테고리",
      links: [
        { label: "전체 글", href: "/" },
      ],
    },
  ],

  // 소셜 링크 — Footer 소셜 아이콘에서 참조
  socialLinks: {
    github: "https://github.com",
  },
}
