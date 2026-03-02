// 글 상세 페이지 — Notion 페이지 ID를 slug로 사용
// generateStaticParams로 빌드 시점에 발행된 모든 글을 정적 페이지로 사전 생성
// 사전 생성으로 첫 방문자도 빠른 응답 속도 경험 (SSG)
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { ArrowLeft, ArrowRight, CalendarDays, FolderOpen } from "lucide-react"
import type { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { NotionBlock } from "@/components/blog/notion-block"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  getPostById,
  getPageBlocks,
  getAllPostIds,
  getPosts,
} from "@/lib/notion"

// generateStaticParams: 빌드 시점에 발행된 모든 글의 ID 목록을 반환
// Next.js가 이 목록으로 정적 페이지를 사전 생성 → CDN 캐싱으로 빠른 응답
// 환경변수 미설정 시(로컬 빌드 등) 빈 배열 반환하여 빌드 실패 방지
export async function generateStaticParams() {
  try {
    const ids = await getAllPostIds()
    return ids.map((id) => ({ slug: id }))
  } catch {
    return []
  }
}

// generateMetadata: 각 글의 제목을 브라우저 탭 타이틀과 OG 태그에 반영
// SEO와 소셜 공유 미리보기를 위해 동적으로 메타데이터 생성
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostById(slug)

  if (!post) {
    return { title: "글을 찾을 수 없습니다" }
  }

  return {
    title: post.title,
    description: `${post.category} — ${post.tags.join(", ")}`,
  }
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params

  // 글 메타데이터와 블록(본문) 병렬 fetch — 두 API 호출이 독립적이므로 동시 실행
  const [post, blocks, allPosts] = await Promise.all([
    getPostById(slug),
    getPageBlocks(slug),
    getPosts(),
  ])

  // 존재하지 않는 글이면 404 페이지로 이동
  if (!post) {
    notFound()
  }

  // 이전/다음 글 계산 — 발행일 내림차순 정렬 기준 (getPosts 반환 순서와 동일)
  const currentIndex = allPosts.findIndex((p) => p.id === slug)
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null

  const formattedDate = post.publishedAt
    ? format(new Date(post.publishedAt), "yyyy년 M월 d일", { locale: ko })
    : "날짜 없음"

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="container mx-auto max-w-3xl px-4 py-10 sm:px-6">
          {/* 글 헤더 — 제목, 카테고리, 발행일, 태그 */}
          <header className="mb-8">
            {/* 홈으로 돌아가는 뒤로가기 링크 */}
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              모든 글 보기
            </Link>

            {/* 카테고리 배지 */}
            {post.category && (
              <div className="mb-4">
                <Link href={`/category/${encodeURIComponent(post.category)}`}>
                  <Badge variant="secondary" className="gap-1.5">
                    <FolderOpen className="h-3 w-3" />
                    {post.category}
                  </Badge>
                </Link>
              </div>
            )}

            {/* 글 제목 */}
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>

            {/* 메타 정보 */}
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              <time dateTime={post.publishedAt}>{formattedDate}</time>
            </div>

            {/* 태그 목록 */}
            {post.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </header>

          <Separator className="mb-8" />

          {/* 글 본문 — Notion 블록 렌더링 */}
          <NotionBlock
            blocks={blocks.filter(
              (b): b is BlockObjectResponse => "type" in b
            )}
          />

          <Separator className="mt-12 mb-8" />

          {/* 이전/다음 글 네비게이션 */}
          <nav aria-label="이전 다음 글 네비게이션">
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
              {/* 이전 글 — 발행일 기준 더 오래된 글 */}
              {prevPost ? (
                <Button
                  variant="outline"
                  asChild
                  className="flex h-auto flex-col items-start gap-1 px-4 py-3 sm:max-w-[45%]"
                >
                  <Link href={`/blog/${prevPost.id}`}>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <ArrowLeft className="h-3 w-3" />
                      이전 글
                    </span>
                    <span className="line-clamp-2 text-sm font-medium text-left">
                      {prevPost.title}
                    </span>
                  </Link>
                </Button>
              ) : (
                <div />
              )}

              {/* 다음 글 — 발행일 기준 더 최신 글 */}
              {nextPost ? (
                <Button
                  variant="outline"
                  asChild
                  className="flex h-auto flex-col items-end gap-1 px-4 py-3 sm:max-w-[45%]"
                >
                  <Link href={`/blog/${nextPost.id}`}>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      다음 글
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="line-clamp-2 text-sm font-medium text-right">
                      {nextPost.title}
                    </span>
                  </Link>
                </Button>
              ) : (
                <div />
              )}
            </div>
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  )
}
