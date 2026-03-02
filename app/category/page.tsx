// 카테고리 인덱스 페이지 — 모든 카테고리 목록 표시
// Navbar의 '카테고리' 링크(/category)가 가리키는 진입점
// Server Component — 정적 데이터이므로 클라이언트 전환 불필요
import type { Metadata } from "next"
import Link from "next/link"
import { FolderOpen } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { getAllCategories } from "@/lib/notion"
import { siteConfig } from "@/lib/constants/site-config"

export const metadata: Metadata = {
  title: `카테고리 | ${siteConfig.name}`,
  description: "블로그의 모든 카테고리를 확인하세요.",
}

export default async function CategoryIndexPage() {
  // 발행된 글에서 카테고리 목록 추출 (중복 제거 완료)
  // Notion API 오류 시 빈 배열 반환으로 페이지 크래시 방지
  const categories = await getAllCategories().catch(() => [])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 페이지 헤더 */}
        <section className="border-b border-border/40 py-12">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              카테고리
            </h1>
            <p className="mt-2 text-muted-foreground">
              총{" "}
              <span className="font-medium text-foreground">
                {categories.length}개
              </span>
              의 카테고리
            </p>
          </div>
        </section>

        {/* 카테고리 목록 */}
        <section className="py-10">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            {categories.length === 0 ? (
              // 카테고리가 없을 때 빈 상태 UI — 사용자에게 명확한 상태 전달
              <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-dashed border-border">
                <p className="text-sm text-muted-foreground">
                  아직 발행된 글이 없습니다.
                </p>
              </div>
            ) : (
              // 반응형 그리드: 모바일 1열 → 태블릿 2열 → 데스크탑 3열
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  // 카드 전체를 링크로 감싸 클릭 영역 최대화
                  <Link
                    key={category}
                    href={`/category/${encodeURIComponent(category)}`}
                    className="group block"
                  >
                    <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
                      <CardContent className="flex items-center gap-3 p-5">
                        <FolderOpen className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                        {/* 카테고리명 — hover 시 primary 색상으로 전환하여 클릭 가능함 암시 */}
                        <span className="font-medium text-foreground transition-colors group-hover:text-primary">
                          {category}
                        </span>
                        <Badge variant="secondary" className="ml-auto shrink-0">
                          카테고리
                        </Badge>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
