"use client"

// next-themes의 ThemeProvider를 클라이언트 컴포넌트로 분리하는 래퍼
// app/layout.tsx는 RSC(React Server Component)로 유지해야 하는데,
// next-themes는 클라이언트 전용이므로 이 파일을 별도로 분리하여 import
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
