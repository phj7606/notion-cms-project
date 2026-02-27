import type { Metadata } from "next"
import { StatsGrid } from "@/components/templates/dashboard/stats-grid"
import { RecentActivity } from "@/components/templates/dashboard/recent-activity"

// title.template(%s | StarterKit) 적용 — layout.tsx의 metadata.title.template 참조
export const metadata: Metadata = {
  title: "대시보드",
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          대시보드
        </h1>
        <p className="text-sm text-muted-foreground">
          서비스 현황과 최근 활동을 확인하세요.
        </p>
      </div>

      {/* 통계 카드 그리드 */}
      <StatsGrid />

      {/* 최근 활동 내역 */}
      <RecentActivity />
    </div>
  )
}
