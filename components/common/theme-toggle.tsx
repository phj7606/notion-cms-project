"use client"

// 다크/라이트 테마 전환 버튼
// SSR 하이드레이션 불일치 방지를 위한 mounted 패턴 적용
import { useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  // useSyncExternalStore로 클라이언트 마운트 여부 감지
  // - getServerSnapshot: SSR 시 false 반환 → 서버에서는 미렌더링
  // - getSnapshot: 클라이언트 시 true 반환 → 마운트 후 렌더링
  // useEffect + setState 방식은 react-hooks/set-state-in-effect 규칙에 위배되므로 이 방식 사용
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  // resolvedTheme: "system" 값을 실제 "dark"/"light"로 해석한 최종 테마
  const { resolvedTheme, setTheme } = useTheme()

  // 마운트 전에는 동일한 크기의 빈 버튼을 렌더링하여 레이아웃 이동(CLS) 방지
  if (!mounted) {
    return <Button variant="ghost" size="icon" className="opacity-0" disabled />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
    >
      {/* 현재 테마의 반대 아이콘을 표시하여 "클릭하면 이렇게 됩니다" 직관적 표현 */}
      {isDark ? (
        <Sun className="h-5 w-5 transition-transform hover:rotate-12" />
      ) : (
        <Moon className="h-5 w-5 transition-transform hover:-rotate-12" />
      )}
    </Button>
  )
}
