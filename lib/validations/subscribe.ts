// 뉴스레터 구독 폼 유효성 검사 스키마
// 이메일 단일 필드만 검증하는 최소한의 스키마
import { z } from "zod"

export const subscribeSchema = z.object({
  email: z
    .string()
    .email({ message: "올바른 이메일 주소를 입력해 주세요" }),
})

export type SubscribeFormValues = z.infer<typeof subscribeSchema>
