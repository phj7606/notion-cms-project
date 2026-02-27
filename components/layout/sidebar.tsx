"use client"

// 대시보드용 수직 사이드바 컴포넌트
// 데스크탑: 고정 사이드바 (접기/펼치기 지원)
// 모바일: Sheet 드로어로 전환하여 화면 공간 효율화
import Link from "next/link"
import { useState } from "react"
import {
  LayoutDashboard,
  BarChart3,
  Settings,
  Users,
  FileText,
  ChevronLeft,
  ChevronRight,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

// 사이드바 메뉴 항목 정의
const sidebarItems = [
  {
    label: "대시보드",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "분석",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    label: "사용자",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    label: "콘텐츠",
    href: "/dashboard/content",
    icon: FileText,
  },
  // 설정은 하단 고정 영역에서만 단일 렌더링 — 여기서 중복 선언 제거
]

// 사이드바 내부 네비게이션 — 데스크탑/모바일 공통으로 재사용
function SidebarNav({ collapsed = false, onLinkClick }: {
  collapsed?: boolean
  onLinkClick?: () => void
}) {
  return (
    <ScrollArea className="flex-1 py-4">
      <nav className="flex flex-col gap-1 px-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onLinkClick}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2",
              "text-sm font-medium text-muted-foreground",
              "transition-colors hover:bg-accent hover:text-foreground",
              // 접힌 상태에서는 아이콘만 보이도록 너비 조정
              collapsed && "justify-center px-2"
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {/* 접힌 상태에서 텍스트 숨김 */}
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
    </ScrollArea>
  )
}

export function Sidebar() {
  // 데스크탑에서 사이드바 접기/펼치기 상태
  const [collapsed, setCollapsed] = useState(false)
  // 모바일 Sheet 드로어 열림 상태
  const [mobileOpen, setMobileOpen] = useState(false)
  const isMobile = useIsMobile()

  // 모바일: Sheet 드로어로 표시
  if (isMobile) {
    return (
      <>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed left-4 top-4 z-50"
              aria-label="사이드바 열기"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex w-64 flex-col p-0">
            <SheetHeader className="border-b px-4 py-4">
              <SheetTitle>메뉴</SheetTitle>
            </SheetHeader>
            <SidebarNav onLinkClick={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </>
    )
  }

  // 데스크탑: 고정 사이드바
  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-background",
        "transition-all duration-300 ease-in-out",
        // 접힌 상태(64px) / 펼친 상태(240px)
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* 사이드바 헤더 — 로고 + 접기 버튼 */}
      <div className="flex h-16 items-center justify-between border-b px-4">
        {!collapsed && (
          <span className="font-semibold text-sm">대시보드</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
          className={cn(collapsed && "mx-auto")}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* 스크롤 가능한 네비게이션 영역 */}
      <SidebarNav collapsed={collapsed} />

      {/* 하단 구분선 */}
      <Separator />
      <div className="p-3">
        <Link
          href="/dashboard/settings"
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2",
            "text-sm font-medium text-muted-foreground",
            "transition-colors hover:bg-accent hover:text-foreground",
            collapsed && "justify-center px-2"
          )}
        >
          <Settings className="h-5 w-5 shrink-0" />
          {!collapsed && <span>설정</span>}
        </Link>
      </div>
    </aside>
  )
}
