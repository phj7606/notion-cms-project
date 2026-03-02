// 홈 페이지 — 최근 발행된 글 목록 표시
// Server Component로 Notion API를 직접 호출하여 SSR로 글 목록 렌더링
// searchParams로 URL 쿼리 파라미터를 받아 클라이언트 검색 필터링 지원
import { Suspense } from "react"
import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { PostList } from "@/components/blog/post-list"
import { SearchBar } from "@/components/blog/search-bar"
import { getPosts } from "@/lib/notion"
import { siteConfig } from "@/lib/constants/site-config"

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
}

// Next.js 15에서 searchParams는 Promise로 전달됨
interface HomePageProps {
  searchParams: Promise<{ query?: string }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  // searchParams를 await하여 쿼리 파라미터 추출
  const { query } = await searchParams

  // Notion API에서 발행된 글 목록 fetch
  // 환경변수 미설정 시 빈 배열 반환 — 개발 환경에서 .env.local 설정 필요
  const posts = await getPosts().catch(() => [])

  // 검색어가 있을 경우 제목, 태그 기준으로 필터링
  // 클라이언트 필터링으로 Notion API 재호출 없이 빠른 반응성 제공
  const filteredPosts = query
    ? posts.filter((post) => {
        const lowerQuery = query.toLowerCase()
        return (
          post.title.toLowerCase().includes(lowerQuery) ||
          post.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
          post.category.toLowerCase().includes(lowerQuery)
        )
      })
    : posts

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 페이지 헤더 — 블로그 제목과 설명 */}
        <section className="border-b border-border/40 py-12">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {siteConfig.description}
            </p>

            {/* 검색 바 — Suspense로 감싸야 useSearchParams 사용 가능 */}
            <div className="mt-6 max-w-md">
              <Suspense fallback={null}>
                <SearchBar />
              </Suspense>
            </div>
          </div>
        </section>

        {/* 글 목록 섹션 */}
        <section className="py-10">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            {/* 검색 결과 수 표시 — 검색 중일 때만 표시 */}
            {query && (
              <p className="mb-6 text-sm text-muted-foreground">
                &quot;{query}&quot; 검색 결과{" "}
                <span className="font-medium text-foreground">
                  {filteredPosts.length}개
                </span>
              </p>
            )}

            <PostList
              posts={filteredPosts}
              emptyMessage={
                query
                  ? `"${query}"에 해당하는 글이 없습니다.`
                  : "아직 발행된 글이 없습니다."
              }
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
