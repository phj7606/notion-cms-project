// CTA(Call-to-Action) 섹션 — 랜딩 페이지 최하단 전환 유도 섹션
// 강조 배경 + 헤드라인 + 구독 폼 조합으로 이메일 수집 또는 가입 유도
import { SubscribeForm } from "@/components/forms/subscribe-form"

export function CtaSection() {
  return (
    // 주요 색상(primary) 배경으로 시각적 강조 — 스크롤 끝에서 눈에 띄게 표시
    <section className="bg-primary py-24 sm:py-32">
      <div className="container mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        {/* 헤드라인 — primary 배경에서 대비를 위해 primary-foreground 색상 사용 */}
        <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
          지금 바로 시작하세요
        </h2>

        <p className="mt-4 text-lg text-primary-foreground/80">
          뉴스레터를 구독하고 최신 업데이트와 팁을 받아보세요.
          언제든지 구독을 취소할 수 있습니다.
        </p>

        {/* 구독 폼 — primary 배경 위에서 input이 잘 보이도록 중앙 정렬 */}
        <div className="mt-8 flex justify-center">
          <div className="w-full max-w-md">
            <SubscribeForm />
          </div>
        </div>

        <p className="mt-4 text-xs text-primary-foreground/60">
          스팸 없음 · 언제든지 구독 취소 가능 · 개인정보 보호
        </p>
      </div>
    </section>
  )
}
