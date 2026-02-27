// 대시보드 레이아웃 — 사이드바 + 상단 헤더 + 콘텐츠 구조
// (dashboard) 라우트 그룹: URL에 영향 없이 레이아웃만 공유
import { Sidebar } from "@/components/layout/sidebar"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { siteConfig } from "@/lib/constants/site-config"
import Link from "next/link"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // 전체 화면 높이를 채우는 flex 컨테이너
    <div className="flex h-screen overflow-hidden bg-background">
      {/* 사이드바 — 데스크탑에서 고정, 모바일에서 Sheet로 전환 */}
      <Sidebar />

      {/* 메인 콘텐츠 영역 */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* 상단 헤더 */}
        <header className="flex h-16 items-center justify-between border-b border-border px-6">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {siteConfig.name}
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>

        {/* 스크롤 가능한 페이지 콘텐츠 */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
