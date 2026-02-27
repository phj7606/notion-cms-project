// 섹션 제목 컴포넌트
// 랜딩 페이지의 각 섹션(Feature, Pricing 등) 상단에 반복 사용
// 정렬 방향을 prop으로 제어하여 다양한 레이아웃에 재사용 가능
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  // 섹션 대제목
  title: string
  // 부제목/설명 (선택적)
  description?: string
  // 텍스트 정렬 방향 — 기본값 center
  align?: "left" | "center"
  className?: string
}

export function SectionHeader({
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        // 정렬에 따라 텍스트와 컨테이너 정렬 조정
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base text-muted-foreground sm:text-lg",
            // 중앙 정렬일 때 가독성을 위해 최대 너비 제한
            align === "center" && "max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
