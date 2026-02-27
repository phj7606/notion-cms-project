// 문의 폼 유효성 검사 스키마
// zod를 사용해 런타임 타입 안전성 보장
// react-hook-form의 zodResolver와 연동하여 폼 검증에 활용
import { z } from "zod"

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, { message: "이름은 2자 이상이어야 합니다" })
    .max(50, { message: "이름은 50자 이하여야 합니다" }),
  email: z
    .string()
    .email({ message: "올바른 이메일 주소를 입력해 주세요" }),
  message: z
    .string()
    .min(10, { message: "메시지는 10자 이상이어야 합니다" })
    .max(1000, { message: "메시지는 1000자 이하여야 합니다" }),
})

// 타입 추론 — 폼 컴포넌트에서 import하여 타입 안전하게 사용
export type ContactFormValues = z.infer<typeof contactSchema>
