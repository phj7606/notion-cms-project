"use client"

// 블로그 검색 바 컴포넌트
// URL searchParams를 통해 서버 컴포넌트와 상태 공유
// 입력 즉시 URL을 업데이트하여 새로고침해도 검색 상태 유지 (공유 가능한 URL)
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"
import { useDebounceCallback } from "usehooks-ts"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // URL의 query 파라미터를 업데이트하여 서버 컴포넌트가 재렌더링하도록 트리거
  // replace로 히스토리 스택을 오염시키지 않음 (뒤로가기 UX 보호)
  const updateSearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set("query", value)
      } else {
        params.delete("query")
      }
      router.replace(`/?${params.toString()}`)
    },
    [router, searchParams]
  )

  // 300ms 디바운스 — 타이핑 중 과도한 URL 업데이트 방지
  const debouncedUpdate = useDebounceCallback(updateSearch, 300)

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
      <Input
        type="text"
        // URL의 현재 query 파라미터를 기본값으로 — 새로고침 후에도 검색어 유지
        defaultValue={searchParams.get("query") ?? ""}
        onChange={(e) => debouncedUpdate(e.target.value)}
        placeholder="글 제목 또는 태그로 검색..."
        className="pl-9"
      />
    </div>
  )
}
