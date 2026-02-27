import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "사용자",
}

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          사용자
        </h1>
        <p className="text-sm text-muted-foreground">
          등록된 사용자 목록과 권한을 관리하세요.
        </p>
      </div>

      {/* 준비 중 플레이스홀더 — 실제 사용자 테이블 컴포넌트로 교체 예정 */}
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border py-24">
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">준비 중입니다.</p>
          <p className="mt-1 text-xs text-muted-foreground">곧 업데이트될 예정입니다.</p>
        </div>
      </div>
    </div>
  )
}
