import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "개인정보처리방침 | StarterKit",
}

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 페이지 헤더 섹션 */}
        <section className="border-b border-border/40 py-16">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">개인정보처리방침</h1>
            <p className="mt-3 text-muted-foreground">수집하는 개인정보의 항목과 처리 방침을 안내합니다.</p>
          </div>
        </section>

        {/* 콘텐츠 영역 — 실제 개인정보처리방침 본문으로 교체 예정 */}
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
