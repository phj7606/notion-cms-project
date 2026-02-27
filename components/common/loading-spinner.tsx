// 로딩 상태 표시 스피너 컴포넌트
// variant로 인라인/전체화면 표시 방식 선택 가능
import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SpinnerVariant } from "@/types"

interface LoadingSpinnerProps {
  // 표시 방식: inline(컨텐츠 영역 내) | fullscreen(전체화면 오버레이)
  variant?: SpinnerVariant
  // 스피너 크기
  size?: "sm" | "md" | "lg"
  // 스피너 아래 표시할 텍스트 (선택적)
  label?: string
  className?: string
}

// 크기별 아이콘 클래스 매핑
const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-8 w-8",
  lg: "h-12 w-12",
}

export function LoadingSpinner({
  variant = "inline",
  size = "md",
  label,
  className,
}: LoadingSpinnerProps) {
  const spinner = (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2",
        className
      )}
    >
      <Loader2
        className={cn(
          sizeClasses[size],
          "animate-spin text-primary"
        )}
      />
      {label && (
        <p className="text-sm text-muted-foreground">{label}</p>
      )}
    </div>
  )

  // fullscreen: 전체 화면을 덮는 반투명 오버레이로 표시
  // 다른 요소 클릭 차단이 필요한 긴 작업(파일 업로드 등)에 적합
  if (variant === "fullscreen") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        {spinner}
      </div>
    )
  }

  // inline: 컨텐츠 영역 내에서 중앙 정렬로 표시
  return (
    <div className="flex min-h-[200px] w-full items-center justify-center">
      {spinner}
    </div>
  )
}
