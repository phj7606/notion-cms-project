"use client"

// 대시보드 통계 그리드 컴포넌트
// 4개의 핵심 KPI를 카드로 표시 — 숫자 + 변화율 + 아이콘 패턴
// date-fns로 "N분 전" 형태의 상대 시간 표시
// "use client" 필수: Date.now() 기반 상대 시간은 SSR/CSR 간 결과가 달라져 하이드레이션 불일치 발생
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, BarChart3 } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { ko } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// 통계 데이터 — 실제 서비스에서는 API에서 받아옴
const stats = [
  {
    title: "총 사용자",
    value: "12,345",
    change: "+12.5%",
    isPositive: true,
    icon: Users,
    // 마지막 업데이트 시간 — formatDistanceToNow로 "3분 전" 형태 변환
    updatedAt: new Date(Date.now() - 3 * 60 * 1000),
  },
  {
    title: "월 매출",
    value: "₩4,250,000",
    change: "+8.2%",
    isPositive: true,
    icon: DollarSign,
    updatedAt: new Date(Date.now() - 5 * 60 * 1000),
  },
  {
    title: "신규 주문",
    value: "1,234",
    change: "-3.1%",
    isPositive: false,
    icon: ShoppingCart,
    updatedAt: new Date(Date.now() - 10 * 60 * 1000),
  },
  {
    title: "전환율",
    value: "3.24%",
    change: "+0.5%",
    isPositive: true,
    icon: BarChart3,
    updatedAt: new Date(Date.now() - 2 * 60 * 1000),
  },
]

export function StatsGrid() {
  return (
    // 4열(데스크탑) / 2열(태블릿) / 1열(모바일) 반응형 그리드
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            {/* 아이콘 배경 */}
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            {/* 핵심 수치 — 크고 굵게 표시 */}
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <div className="mt-1 flex items-center gap-2">
              {/* 변화율 배지 — 상승/하락 색상 구분 */}
              <Badge
                variant="outline"
                className={cn(
                  "gap-1 px-1.5 py-0 text-xs font-medium",
                  stat.isPositive
                    ? "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
                    : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                )}
              >
                {stat.isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {stat.change}
              </Badge>
              {/* 상대 시간 — date-fns의 한국어 로케일 적용 */}
              <span className="text-xs text-muted-foreground">
                {formatDistanceToNow(stat.updatedAt, {
                  addSuffix: true,
                  locale: ko,
                })}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
