// Notion 블록 렌더러 컴포넌트
// 블록 배열을 받아 타입별 적절한 HTML 요소로 렌더링
// Server Component — 블록 데이터는 서버에서 fetch하므로 클라이언트 전환 불필요
import type { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints"
import { renderBlocks } from "@/lib/notion-renderer"

interface NotionBlockProps {
  // Notion API에서 가져온 블록 배열
  blocks: BlockObjectResponse[]
}

export function NotionBlock({ blocks }: NotionBlockProps) {
  return (
    // prose 없이 직접 스타일 적용 — Tailwind Typography 미설치 환경에서도 동작
    // notion-renderer.tsx의 renderBlocks가 실제 변환 로직 담당
    <div className="mx-auto max-w-3xl">{renderBlocks(blocks)}</div>
  )
}
