"use client"

// 검색 폼 컴포넌트
// useDebounceValue(usehooks-ts 직접 import)로 입력마다 API 호출하지 않고 300ms 지연 후 실행
// 타이핑 중 불필요한 요청을 줄여 서버 부하 감소
import { useEffect, useState } from "react"
import { useDebounceValue } from "usehooks-ts"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SearchFormProps {
  // 디바운스 후 실행될 검색 콜백 — 외부에서 실제 검색 로직 주입
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}

export function SearchForm({
  onSearch,
  placeholder = "검색어를 입력하세요...",
  className,
}: SearchFormProps) {
  // 즉시 입력값 — Input UI 표시와 X 버튼 조건 렌더링에 사용
  const [inputValue, setInputValue] = useState("")
  // 300ms 입력 중단 후 업데이트되는 디바운스 값 — API 호출 트리거
  // useDebounceValue: [debouncedValue, setDebouncedValue] 반환
  const [debouncedValue, setDebouncedValue] = useDebounceValue("", 300)

  const handleChange = (value: string) => {
    // 입력 즉시 UI 반영 (타이핑 지연 없음)
    setInputValue(value)
    // 디바운스 타이머 시작 — 300ms 후 debouncedValue 업데이트
    setDebouncedValue(value)
  }

  const handleClear = () => {
    setInputValue("")
    setDebouncedValue("")
  }

  // debouncedValue 변경 시 검색 콜백 실행
  useEffect(() => {
    onSearch(debouncedValue)
  }, [debouncedValue, onSearch])

  return (
    <div className={cn("relative flex items-center", className)}>
      {/* 검색 아이콘 — 포인터 이벤트 없이 장식용으로만 사용 */}
      <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        type="text"
        value={inputValue}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        // 좌우 패딩으로 아이콘 영역 확보
        className="pl-9 pr-9"
      />
      {/* 입력값이 있을 때만 초기화 버튼 표시 */}
      {inputValue && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 h-7 w-7"
          onClick={handleClear}
          aria-label="검색어 지우기"
        >
          <X className="h-3 w-3" />
        </Button>
      )}
    </div>
  )
}
