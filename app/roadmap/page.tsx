import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

// 루트 레이아웃은 Navbar/Footer를 포함하지 않으므로 각 공개 페이지에서 직접 추가
export const metadata: Metadata = {
  title: "로드맵 | StarterKit",
}

export default function RoadmapPage() {
  return (
    // min-h-screen + flex-col: 콘텐츠가 적어도 Footer가 하단에 위치하도록 보장
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 페이지 헤더 섹션 */}
        <section className="border-b border-border/40 py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">로드맵</h1>
            <p className="mt-3 text-muted-foreground">앞으로 추가될 기능과 개선 계획을 확인하세요.</p>
          </div>
        </section>

        {/* 콘텐츠 영역 — 실제 로드맵 타임라인 컴포넌트로 교체 예정 */}
        <section className="py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center rounded-lg border border-dashed border-border py-32">
              <p className="text-sm text-muted-foreground">준비 중입니다.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
