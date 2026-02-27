// 빈 상태 표시 컴포넌트
// 데이터가 없거나 검색 결과가 없을 때 사용자에게 안내하는 UI
// DataTable, 목록 등 다양한 영역에서 재사용
import type { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  // 대표 아이콘 — Lucide 아이콘 컴포넌트
  icon?: LucideIcon
  // 주요 안내 메시지
  title: string
  // 부가 설명 (선택적)
  description?: string
  // CTA 버튼 구성 (선택적)
  action?: {
    label: string
    onClick: () => void
    variant?: "default" | "outline" | "ghost"
  }
  className?: string
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-16 text-center",
        className
      )}
    >
      {/* 아이콘 영역 — 배경 원형으로 시각적 강조 */}
      {Icon && (
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
      )}

      <div className="flex flex-col gap-1">
        <h3 className="font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {/* 행동 유도 버튼 — action prop이 있을 때만 렌더링 */}
      {action && (
        <Button
          variant={action.variant ?? "default"}
          onClick={action.onClick}
          className="mt-2"
        >
          {action.label}
        </Button>
      )}
    </div>
  )
}
