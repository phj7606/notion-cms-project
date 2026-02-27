// 고객 후기 섹션 — 사회적 증거로 신뢰도 향상
// Avatar + 별점 + 인용문 패턴으로 실제 사용자 경험 전달
import { Star } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"

// 후기 데이터 — 실제 서비스에서는 CMS나 API에서 가져옴
const testimonials = [
  {
    name: "김지훈",
    role: "풀스택 개발자",
    // 실제 아바타 이미지가 없으면 AvatarFallback(이니셜)이 표시됨
    avatar: "",
    initials: "김지",
    rating: 5,
    content:
      "처음 설정에 시간을 낭비하지 않고 바로 개발에 집중할 수 있어서 좋았습니다. 컴포넌트 구조가 잘 설계되어 있어 확장도 쉬웠어요.",
  },
  {
    name: "이수연",
    role: "프론트엔드 엔지니어",
    avatar: "",
    initials: "이수",
    rating: 5,
    content:
      "다크 모드와 반응형 디자인이 기본 제공되어 따로 구현할 필요가 없었습니다. TypeScript 타입도 잘 정의되어 있어 개발 경험이 훌륭했어요.",
  },
  {
    name: "박민준",
    role: "스타트업 CTO",
    avatar: "",
    initials: "박민",
    rating: 5,
    content:
      "MVP를 단 며칠 만에 완성할 수 있었습니다. 대시보드 컴포넌트가 특히 유용했고, 팀 전체가 일관된 코드 스타일로 작업할 수 있었습니다.",
  },
]

export function TestimonialSection() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="개발자들의 이야기"
          description="전 세계 개발자들이 이 스타터킷으로 제품을 만들고 있습니다."
        />

        {/* 후기 카드 그리드 — 3열(데스크탑) / 1열(모바일) */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="border-border/50 bg-background"
            >
              <CardContent className="pt-6">
                {/* 별점 표시 */}
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* 후기 인용문 */}
                <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                {/* 작성자 정보 */}
                <div className="mt-6 flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    {/* 아바타 URL이 있을 때만 이미지 로드 — 없으면 404 요청 방지 */}
                    {testimonial.avatar && (
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    )}
                    {/* 이미지가 없거나 로드 실패 시 이니셜로 폴백 */}
                    <AvatarFallback className="text-xs">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
