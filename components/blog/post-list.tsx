// 글 목록 그리드 래퍼 컴포넌트
// PostCard를 반응형 그리드로 배열하고, 빈 상태와 로딩 상태를 처리
// Server Component — 데이터 수신 후 정적 렌더링
import { PostCard } from "@/components/blog/post-card"
import type { Post } from "@/types"

interface PostListProps {
  posts: Post[]
  // 빈 상태 메시지 커스터마이즈 가능 — 홈/카테고리 페이지마다 다른 메시지 표시
  emptyMessage?: string
}

export function PostList({
  posts,
  emptyMessage = "아직 발행된 글이 없습니다.",
}: PostListProps) {
  // 글이 없을 때 빈 상태 UI 표시 — 사용자에게 명확한 상태 전달
  if (posts.length === 0) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-dashed border-border">
        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    // 반응형 그리드: 모바일 1열 → 태블릿 2열 → 데스크탑 3열
    // gap-6으로 카드 간 충분한 여백 확보
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
