import type { Metadata } from "next"

// title.template(%s | StarterKit) 적용 — layout.tsx의 metadata.title.template 참조
export const metadata: Metadata = {
  title: "분석",
}

export default function AnalyticsPage() {
  return (
    // 대시보드 레이아웃(Sidebar + header + main)은 (dashboard)/layout.tsx가 제공
    // 이 컴포넌트는 <main> 내부의 콘텐츠 영역만 담당
    <div className="flex flex-col gap-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          분석
        </h1>
        <p className="text-sm text-muted-foreground">
          서비스 사용 현황과 주요 지표를 확인하세요.
        </p>
      </div>

      {/* 준비 중 플레이스홀더 — 실제 차트/통계 컴포넌트로 교체 예정 */}
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border py-24">
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">준비 중입니다.</p>
          <p className="mt-1 text-xs text-muted-foreground">곧 업데이트될 예정입니다.</p>
        </div>
      </div>
    </div>
  )
}
