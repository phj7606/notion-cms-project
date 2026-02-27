"use client"

// 문의 폼 컴포넌트
// react-hook-form + zodResolver 패턴으로 유효성 검사와 상태 관리 통합
// 비제어 컴포넌트 방식이라 리렌더링 최소화 — 대규모 폼에서 성능 이점
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validations/contact"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<ContactFormValues>({
    // zodResolver: zod 스키마와 react-hook-form을 연결하는 어댑터
    // 필드 blur 시 실시간 유효성 검사 + 제출 시 전체 검사 수행
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  })

  // _data: 현재는 API 미연동으로 사용하지 않지만, 추후 API 연동 시 활용 예정
  const onSubmit = async (_data: ContactFormValues) => {
    setIsSubmitting(true)
    try {
      // 실제 API 연동 시 이 부분을 교체
      // 예: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast.success("메시지가 전송되었습니다", {
        description: "빠른 시일 내에 답변 드리겠습니다.",
      })
      form.reset()
    } catch {
      toast.error("전송에 실패했습니다", {
        description: "잠시 후 다시 시도해 주세요.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    // Form: ShadcnUI의 FormProvider 래퍼 — useForm의 컨텍스트를 하위에 전달
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
      >
        {/* 이름 필드 */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이름</FormLabel>
              <FormControl>
                <Input placeholder="홍길동" {...field} />
              </FormControl>
              {/* FormMessage: zod 에러 메시지를 자동으로 표시 */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 이메일 필드 */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="hello@example.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 메시지 필드 */}
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>메시지</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="문의 내용을 입력해 주세요..."
                  className="min-h-[120px] resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {/* 제출 중 스피너로 진행 상태 표시 */}
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "전송 중..." : "메시지 보내기"}
        </Button>
      </form>
    </Form>
  )
}
