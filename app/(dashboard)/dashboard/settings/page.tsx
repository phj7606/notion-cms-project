import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "설정",
}

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          설정
        </h1>
        <p className="text-sm text-muted-foreground">
          계정 및 서비스 환경설정을 변경하세요.
        </p>
      </div>

      {/* 준비 중 플레이스홀더 — 실제 설정 폼 컴포넌트로 교체 예정 */}
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border py-24">
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">준비 중입니다.</p>
          <p className="mt-1 text-xs text-muted-foreground">곧 업데이트될 예정입니다.</p>
        </div>
      </div>
    </div>
  )
}
