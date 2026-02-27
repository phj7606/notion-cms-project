// 사이트 하단 푸터 컴포넌트
// 3단 구조: 브랜드 소개 | 링크 그룹 | 저작권 정보
// Server Component — 정적 콘텐츠이므로 클라이언트 전환 없이 RSC 유지
import Link from "next/link"
import { Github, Twitter } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { siteConfig } from "@/lib/constants/site-config"
import { format } from "date-fns"

export function Footer() {
  // 빌드 시점의 연도를 표시 — date-fns로 포맷팅
  const currentYear = format(new Date(), "yyyy")

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* 상단: 브랜드 + 링크 그룹 */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* 브랜드 영역 — 서비스 소개 및 소셜 링크 */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="text-lg font-bold text-primary hover:opacity-80 transition-opacity"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {siteConfig.description}
            </p>
            {/* 소셜 링크 아이콘 */}
            <div className="mt-4 flex items-center gap-3">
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
              {siteConfig.socialLinks.twitter && (
                <Link
                  href={siteConfig.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </Link>
              )}
            </div>
          </div>

          {/* 링크 그룹 — site-config의 footerLinks를 순회하여 렌더링 */}
          {siteConfig.footerLinks.map((group) => (
            <div key={group.group}>
              <h3 className="text-sm font-semibold text-foreground">
                {group.group}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 하단 구분선 + 저작권 */}
        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          © {currentYear} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
