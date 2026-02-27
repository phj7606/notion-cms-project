import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/providers/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { siteConfig } from "@/lib/constants/site-config"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// title.template을 사용하면 하위 페이지에서 "%s | StarterKit" 형태로 자동 조합됨
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // suppressHydrationWarning: next-themes가 SSR/CSR 간 테마 클래스 적용 시
    // 발생하는 하이드레이션 불일치 경고를 억제하기 위해 필요
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* attribute="class": Tailwind의 dark: 접두사와 연동하기 위해 class 속성 사용 */}
        {/* defaultTheme="system": 초기 방문 시 OS 설정을 따름 */}
        {/* enableSystem: 시스템 테마 변경 감지 활성화 */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* TooltipProvider: Tooltip 컴포넌트가 앱 어디서든 동작하도록 전역 래핑 */}
          <TooltipProvider>
            {children}
          </TooltipProvider>
          {/* Toaster: 폼 제출 등 사용자 액션 피드백용 토스트 알림 */}
          {/* richColors: 성공/실패 색상 자동 적용, position: 우측 상단 고정 */}
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  )
}
