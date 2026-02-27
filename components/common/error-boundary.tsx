"use client"

// React 에러 바운더리 — 하위 컴포넌트 트리에서 발생한 에러를 포착
// 함수형 컴포넌트로는 구현 불가 — 클래스 컴포넌트만 getDerivedStateFromError 사용 가능
// "use client" 필수: 에러 바운더리는 항상 클라이언트 사이드 동작
import { Component, type ReactNode } from "react"
import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorBoundaryProps {
  children: ReactNode
  // 에러 발생 시 표시할 커스텀 UI (없으면 기본 에러 UI 표시)
  fallback?: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  // 자식 컴포넌트에서 에러 발생 시 상태 업데이트
  // render 단계에서 실행 — 사이드 이펙트 없이 상태만 변경
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  // 에러 로깅 — 실제 프로덕션에서는 Sentry 등 모니터링 서비스로 전송
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo)
  }

  // 에러 상태 초기화 — "다시 시도" 버튼 클릭 시 재렌더링 시도
  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      // 커스텀 fallback UI가 제공된 경우 우선 사용
      if (this.props.fallback) {
        return this.props.fallback
      }

      // 기본 에러 UI
      return (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 rounded-lg border border-destructive/20 bg-destructive/5 p-8">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <div className="text-center">
            <h3 className="font-semibold text-foreground">
              문제가 발생했습니다
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {this.state.error?.message || "알 수 없는 오류가 발생했습니다"}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={this.handleReset}
            className="gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            다시 시도
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
