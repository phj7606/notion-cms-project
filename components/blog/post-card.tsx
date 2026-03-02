// 글 목록 카드 컴포넌트
// 홈 페이지와 카테고리 페이지에서 글 하나를 카드 형태로 표시
// Server Component — 정적 데이터 렌더링이므로 클라이언트 전환 불필요
import Link from "next/link"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { CalendarDays, FolderOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import type { Post } from "@/types"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  // 발행일을 "YYYY년 MM월 DD일" 형태로 포맷팅
  // 한국어 로케일 적용으로 자연스러운 날짜 표기
  const formattedDate = post.publishedAt
    ? format(new Date(post.publishedAt), "yyyy년 M월 d일", { locale: ko })
    : "날짜 없음"

  return (
    // 카드 전체를 링크로 감싸 클릭 영역 최대화 (UX 향상)
    <Link href={`/blog/${post.id}`} className="group block">
      <Card className="h-full transition-all duration-200 hover:border-primary/50 hover:shadow-md">
        <CardHeader className="pb-3">
          {/* 카테고리 배지 — 글의 주제를 한눈에 파악 */}
          {post.category && (
            <div className="mb-2">
              <Badge variant="secondary" className="gap-1.5">
                <FolderOpen className="h-3 w-3" />
                {post.category}
              </Badge>
            </div>
          )}

          {/* 글 제목 — hover 시 primary 색상으로 전환하여 클릭 가능함을 암시 */}
          <h2 className="text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2">
            {post.title}
          </h2>
        </CardHeader>

        <CardContent>
          {/* 메타 정보: 발행일 */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            <time dateTime={post.publishedAt}>{formattedDate}</time>
          </div>

          {/* 태그 목록 — 글의 세부 주제 표시 */}
          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
