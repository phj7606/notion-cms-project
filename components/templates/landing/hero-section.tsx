// 랜딩 페이지 히어로 섹션 — 사용자가 처음 보는 최상단 섹션
// 헤드라인 + 서브텍스트 + CTA 버튼 2개 구성
// Server Component 유지 — 정적 콘텐츠이므로 클라이언트 전환 불필요
import Link from "next/link"
import { ArrowRight, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* 배경 그라디언트 장식 — 시각적 깊이감 추가 */}
      <div
        className="absolute inset-0 -z-10 opacity-30 dark:opacity-20"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary/20 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* 상단 배지 — 새 소식이나 버전 정보 강조 */}
        <Badge variant="outline" className="mb-6 gap-1.5 px-3 py-1 text-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
          Next.js 15 + React 19 지원
        </Badge>

        {/* 메인 헤드라인 — 가장 큰 폰트로 핵심 가치 전달 */}
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          현대적인 웹앱을
          <br />
          <span className="text-primary">빠르게 시작</span>하세요
        </h1>

        {/* 서브텍스트 — 헤드라인을 뒷받침하는 구체적 설명 */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Next.js 15, TypeScript, Tailwind CSS v4, ShadcnUI로 구성된
          프로덕션 레디 스타터킷. 설정 없이 바로 개발을 시작하세요.
        </p>

        {/* CTA 버튼 영역 — Primary + Ghost 두 가지 옵션 제공 */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* 주요 행동 유도 버튼 */}
          <Button asChild size="lg" className="gap-2">
            <Link href="/dashboard">
              시작하기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          {/* 보조 버튼 — 코드를 직접 보고 싶은 사용자를 위한 GitHub 링크 */}
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              GitHub에서 보기
            </Link>
          </Button>
        </div>

        {/* 신뢰 지표 — 사회적 증거로 전환율 향상 */}
        <p className="mt-8 text-sm text-muted-foreground">
          무료 오픈소스 · MIT 라이선스 · TypeScript 완전 지원
        </p>
      </div>
    </section>
  )
}
