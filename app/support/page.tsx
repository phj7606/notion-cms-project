import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "지원 | StarterKit",
}

export default function SupportPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 페이지 헤더 섹션 */}
        <section className="border-b border-border/40 py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">지원</h1>
            <p className="mt-3 text-muted-foreground">문의사항이 있으시면 언제든지 연락해 주세요.</p>
          </div>
        </section>

        {/* 콘텐츠 영역 — 실제 문의 폼/FAQ 컴포넌트로 교체 예정 */}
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
