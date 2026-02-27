"use client"

// 상단 고정 네비게이션 바
// 데스크탑: 로고 | 네비게이션 링크 | 테마 토글
// 모바일: 로고 | 햄버거 버튼 → Sheet 드로어
import Link from "next/link"
import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { siteConfig } from "@/lib/constants/site-config"
import { cn } from "@/lib/utils"

export function Navbar() {
  // 모바일 Sheet 드로어 열림 상태 관리
  const [isOpen, setIsOpen] = useState(false)

  return (
    // sticky + backdrop-blur: 스크롤해도 상단 고정, 배경 흐림 효과로 가독성 유지
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 로고 영역 */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-lg transition-opacity hover:opacity-80"
        >
          <span className="text-primary">{siteConfig.name}</span>
        </Link>

        {/* 데스크탑 네비게이션 — md 이상에서만 표시 (CSS로 제어, hydration 일치) */}
        <nav className="hidden md:flex items-center gap-6">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-muted-foreground",
                "transition-colors hover:text-foreground"
              )}
              {...(link.external && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 우측 액션 영역 */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* 모바일 햄버거 메뉴 — md 미만에서만 표시 (CSS로 제어, hydration 일치) */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="메뉴 열기">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    {siteConfig.name}
                  </SheetTitle>
                </SheetHeader>
                {/* 드로어 내부 네비게이션 링크 목록 */}
                <nav className="mt-6 flex flex-col gap-1">
                  {siteConfig.navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      // 링크 클릭 시 드로어 닫기
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2 text-sm font-medium",
                        "text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
