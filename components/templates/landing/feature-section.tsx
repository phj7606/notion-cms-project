// 기능 소개 섹션 — 제품의 핵심 특징을 카드 그리드로 표시
// 아이콘 + 제목 + 설명 패턴으로 스캔하기 쉬운 구조
import {
  Zap,
  Shield,
  Palette,
  Code2,
  Smartphone,
  BarChart3,
} from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"

// 기능 항목 데이터 — 컴포넌트와 데이터 분리로 유지보수 용이
const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description:
      "사전 구성된 컴포넌트와 레이아웃으로 반복 작업을 줄이고 비즈니스 로직에 집중하세요.",
  },
  {
    icon: Shield,
    title: "타입 안전성",
    description:
      "TypeScript와 Zod 스키마로 런타임 에러를 컴파일 타임에 잡아냅니다.",
  },
  {
    icon: Palette,
    title: "다크 모드",
    description:
      "next-themes와 Tailwind dark: 클래스로 완벽한 다크/라이트 테마 전환을 지원합니다.",
  },
  {
    icon: Code2,
    title: "모던 스택",
    description:
      "Next.js 15 App Router, React 19, Tailwind CSS v4의 최신 기능을 활용합니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description:
      "모바일 퍼스트로 설계된 컴포넌트로 모든 화면 크기에서 최적의 경험을 제공합니다.",
  },
  {
    icon: BarChart3,
    title: "대시보드 레디",
    description:
      "통계 그리드, 데이터 테이블, 차트 등 대시보드 구축에 필요한 컴포넌트를 제공합니다.",
  },
]

export function FeatureSection() {
  return (
    <section id="features" className="bg-muted/30 py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 — 중앙 정렬 */}
        <SectionHeader
          title="개발에 필요한 모든 것"
          description="검증된 라이브러리와 패턴으로 구성된 프로덕션 레디 스타터킷입니다."
        />

        {/* 기능 카드 그리드 — 3열(데스크탑) / 2열(태블릿) / 1열(모바일) */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="border-border/50 bg-background transition-shadow hover:shadow-md"
            >
              <CardHeader className="pb-3">
                {/* 아이콘 배경 원형 강조 */}
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
