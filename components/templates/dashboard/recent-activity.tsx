// 최근 활동 내역 컴포넌트
// Avatar + Badge + 상대 시간으로 이벤트 스트림 표시
// ScrollArea로 고정 높이 내에서 스크롤 가능하도록 처리
import { formatDistanceToNow } from "date-fns"
import { ko } from "date-fns/locale"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

// 활동 이벤트 타입 정의
type ActivityType = "join" | "purchase" | "comment" | "upgrade" | "cancel"

// 활동 타입별 Badge 스타일 매핑
const activityVariants: Record<ActivityType, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  join: { label: "가입", variant: "default" },
  purchase: { label: "구매", variant: "secondary" },
  comment: { label: "댓글", variant: "outline" },
  upgrade: { label: "업그레이드", variant: "default" },
  cancel: { label: "취소", variant: "destructive" },
}

// 활동 내역 데이터 — 실제 서비스에서는 API에서 페이지네이션으로 로드
const activities = [
  {
    id: 1,
    user: { name: "김민서", avatar: "", initials: "김민" },
    type: "join" as ActivityType,
    description: "새 계정을 생성했습니다",
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    id: 2,
    user: { name: "이준혁", avatar: "", initials: "이준" },
    type: "purchase" as ActivityType,
    description: "프로 플랜을 구매했습니다",
    createdAt: new Date(Date.now() - 12 * 60 * 1000),
  },
  {
    id: 3,
    user: { name: "박서연", avatar: "", initials: "박서" },
    type: "comment" as ActivityType,
    description: "피드백을 남겼습니다",
    createdAt: new Date(Date.now() - 34 * 60 * 1000),
  },
  {
    id: 4,
    user: { name: "최도현", avatar: "", initials: "최도" },
    type: "upgrade" as ActivityType,
    description: "팀 플랜으로 업그레이드했습니다",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
  },
  {
    id: 5,
    user: { name: "정하은", avatar: "", initials: "정하" },
    type: "cancel" as ActivityType,
    description: "구독을 취소했습니다",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 6,
    user: { name: "한지원", avatar: "", initials: "한지" },
    type: "join" as ActivityType,
    description: "새 계정을 생성했습니다",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
  },
]

export function RecentActivity() {
  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-base font-semibold">최근 활동</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* 고정 높이로 카드 크기 일정하게 유지, 내부만 스크롤 */}
        <ScrollArea className="h-[400px] px-6">
          <div className="divide-y divide-border/50">
            {activities.map((activity) => {
              const typeConfig = activityVariants[activity.type]
              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 py-4"
                >
                  {/* 사용자 아바타 */}
                  <Avatar className="h-8 w-8 shrink-0">
                    {/* 빈 문자열은 src=""로 렌더링되어 불필요한 404 요청 발생 — 값이 있을 때만 렌더링 */}
                    {activity.user.avatar && (
                      <AvatarImage
                        src={activity.user.avatar}
                        alt={activity.user.name}
                      />
                    )}
                    <AvatarFallback className="text-xs">
                      {activity.user.initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground truncate">
                        {activity.user.name}
                      </span>
                      {/* 활동 유형 Badge */}
                      <Badge
                        variant={typeConfig.variant}
                        className="text-xs px-1.5 py-0"
                      >
                        {typeConfig.label}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground truncate">
                      {activity.description}
                    </p>
                  </div>

                  {/* 상대 시간 — date-fns 한국어 로케일 */}
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatDistanceToNow(activity.createdAt, {
                      addSuffix: true,
                      locale: ko,
                    })}
                  </span>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
