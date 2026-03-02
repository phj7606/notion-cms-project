// 사이트 하단 푸터 컴포넌트
// 블로그에 맞게 간결하게 구성: 브랜드 소개 + 저작권 정보
// Server Component — 정적 콘텐츠이므로 클라이언트 전환 없이 RSC 유지
import Link from "next/link"
import { Github } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { siteConfig } from "@/lib/constants/site-config"
import { format } from "date-fns"

export function Footer() {
  // 빌드 시점의 연도를 표시 — date-fns로 포맷팅
  const currentYear = format(new Date(), "yyyy")

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* 브랜드 + 소셜 링크 */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <Link
            href="/"
            className="text-base font-bold text-primary hover:opacity-80 transition-opacity"
          >
            {siteConfig.name}
          </Link>

          {/* 소셜 링크 아이콘 */}
          <div className="flex items-center gap-3">
            {siteConfig.socialLinks.github && (
              <Link
                href={siteConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>

        <Separator className="my-6" />

        {/* 저작권 */}
        <p className="text-center text-sm text-muted-foreground">
          © {currentYear} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
