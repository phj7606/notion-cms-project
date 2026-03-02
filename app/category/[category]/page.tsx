// 카테고리별 글 목록 페이지
// /category/[category] 경로로 특정 카테고리의 발행된 글만 표시
// generateStaticParams로 모든 카테고리 페이지를 빌드 시점에 정적 생성
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { PostList } from "@/components/blog/post-list"
import { getPostsByCategory, getAllCategories } from "@/lib/notion"

// generateStaticParams: 존재하는 모든 카테고리 페이지를 사전 생성
// 새 카테고리 추가 시 revalidation 또는 재빌드 필요
// 환경변수 미설정 시(로컬 빌드 등) 빈 배열 반환하여 빌드 실패 방지
export async function generateStaticParams() {
  try {
    const categories = await getAllCategories()
    return categories.map((category) => ({
      // URL 인코딩된 카테고리명으로 경로 생성
      category: encodeURIComponent(category),
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  const decodedCategory = decodeURIComponent(category)

  return {
    title: `${decodedCategory} 카테고리`,
    description: `${decodedCategory} 카테고리의 모든 글을 확인하세요.`,
  }
}

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  // URL 인코딩된 카테고리명을 원래 문자열로 복원
  const decodedCategory = decodeURIComponent(category)

  // 해당 카테고리의 발행된 글만 fetch
  const posts = await getPostsByCategory(decodedCategory)

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* 페이지 헤더 */}
        <section className="border-b border-border/40 py-12">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            {/* 전체 글 목록으로 돌아가는 링크 */}
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              전체 글 보기
            </Link>

            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {decodedCategory}
            </h1>
            <p className="mt-2 text-muted-foreground">
              총{" "}
              <span className="font-medium text-foreground">{posts.length}개</span>
              의 글
            </p>
          </div>
        </section>

        {/* 카테고리별 글 목록 */}
        <section className="py-10">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <PostList
              posts={posts}
              emptyMessage={`${decodedCategory} 카테고리에 발행된 글이 없습니다.`}
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
