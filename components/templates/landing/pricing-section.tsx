"use client"

// 가격 플랜 섹션 — 월간/연간 전환 토글 + 플랜 비교 카드
// Switch 토글로 요금 변경 시 애니메이션 없이 즉시 갱신 (CSR 필요)
import { useState } from "react"
import { Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { SectionHeader } from "@/components/common/section-header"
import { cn } from "@/lib/utils"

// 가격 플랜 데이터
const plans = [
  {
    name: "무료",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "개인 프로젝트 및 학습용",
    features: [
      "프로젝트 3개",
      "기본 컴포넌트",
      "커뮤니티 지원",
      "GitHub 접근",
    ],
    cta: "무료로 시작",
    highlighted: false,
  },
  {
    name: "프로",
    monthlyPrice: 19,
    yearlyPrice: 15,
    description: "개인 개발자 및 소규모 팀",
    features: [
      "무제한 프로젝트",
      "전체 컴포넌트 라이브러리",
      "이메일 지원",
      "프리미엄 템플릿",
      "우선 업데이트",
    ],
    cta: "프로 시작하기",
    // 추천 플랜 강조 표시
    highlighted: true,
  },
  {
    name: "팀",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "성장하는 팀을 위한 플랜",
    features: [
      "프로 플랜 전체 포함",
      "팀원 무제한",
      "전용 지원",
      "커스텀 컴포넌트",
      "SLA 보장",
    ],
    cta: "팀 플랜 시작",
    highlighted: false,
  },
]

export function PricingSection() {
  // false: 월간 요금, true: 연간 요금
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="pricing" className="bg-background py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="합리적인 가격"
          description="작게 시작하고, 필요에 따라 확장하세요."
        />

        {/* 월간/연간 전환 토글 */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <Label htmlFor="billing-toggle" className="text-sm font-medium">
            월간
          </Label>
          <Switch
            id="billing-toggle"
            checked={isYearly}
            onCheckedChange={setIsYearly}
          />
          <Label htmlFor="billing-toggle" className="flex items-center gap-2 text-sm font-medium">
            연간
            {/* 연간 할인 배지 — 전환 유도 */}
            <Badge variant="secondary" className="text-xs">
              20% 절약
            </Badge>
          </Label>
        </div>

        {/* 플랜 카드 그리드 — 3열(데스크탑) / 1열(모바일) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col",
                // 추천 플랜은 테두리와 그림자로 시각적 강조
                plan.highlighted
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border/50"
              )}
            >
              {/* 추천 배지 — 절대 위치로 카드 상단에 오버레이 */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="px-3 py-0.5 text-xs">추천</Badge>
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold text-lg text-foreground">
                    {plan.name}
                  </h3>
                </div>
                {/* 가격 표시 — 토글 상태에 따라 월간/연간 가격 전환 */}
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    ₩{isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  {plan.monthlyPrice > 0 && (
                    <span className="text-sm text-muted-foreground">/월</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>

              <CardContent className="flex-1">
                {/* 기능 목록 */}
                <ul className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
