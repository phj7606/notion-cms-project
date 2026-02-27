"use client"

// 뉴스레터 구독 폼 컴포넌트
// 이메일 단일 필드 + react-hook-form + zodResolver 조합
// CTA 섹션이나 푸터에서 임베드하여 사용
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import {
  subscribeSchema,
  type SubscribeFormValues,
} from "@/lib/validations/subscribe"

export function SubscribeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<SubscribeFormValues>({
    resolver: zodResolver(subscribeSchema),
    defaultValues: { email: "" },
  })

  const onSubmit = async (data: SubscribeFormValues) => {
    setIsSubmitting(true)
    try {
      // 실제 뉴스레터 서비스 API 연동 포인트
      // 예: Mailchimp, ConvertKit, Resend 등
      await new Promise((resolve) => setTimeout(resolve, 800))

      toast.success("구독 완료!", {
        description: `${data.email}으로 확인 메일을 보냈습니다.`,
      })
      form.reset()
    } catch {
      toast.error("구독에 실패했습니다", {
        description: "잠시 후 다시 시도해 주세요.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      {/* 이메일 + 버튼을 한 줄에 배치하는 인라인 폼 */}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full max-w-md gap-2"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  {...field}
                />
              </FormControl>
              {/* 에러 메시지가 있으면 인라인으로 표시 */}
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "처리 중..." : "구독하기"}
        </Button>
      </form>
    </Form>
  )
}
