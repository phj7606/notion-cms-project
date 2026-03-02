// Notion 블록 타입별 JSX 변환 유틸리티
// @notionhq/client의 BlockObjectResponse를 읽어 각 블록 타입에 맞는 HTML 요소로 변환
// 블록 타입 추가 시 이 파일의 renderBlock 함수에만 case 추가하면 됨
import type { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints"

// RichText 배열에서 plain_text를 추출하여 단순 문자열로 반환
// Notion RichText는 스타일(bold, italic 등) 정보를 포함하므로
// 간단한 렌더링에서는 plain_text만 추출하여 사용
function extractPlainText(
  richText: Array<{ plain_text: string }>
): string {
  return richText.map((t) => t.plain_text).join("")
}

// RichText 배열을 인라인 스타일이 적용된 JSX로 변환
// bold, italic, code, strikethrough, underline 스타일 지원
function renderRichText(
  richText: Array<{
    plain_text: string
    annotations: {
      bold: boolean
      italic: boolean
      strikethrough: boolean
      underline: boolean
      code: boolean
    }
    href: string | null
  }>
): React.ReactNode {
  return richText.map((text, index) => {
    const { annotations, plain_text, href } = text
    let node: React.ReactNode = plain_text

    // code는 다른 스타일과 중첩하지 않음 — 코드 블록 내 인라인 코드
    if (annotations.code) {
      return (
        <code
          key={index}
          className="rounded bg-muted px-1 py-0.5 font-mono text-sm text-foreground"
        >
          {plain_text}
        </code>
      )
    }

    // 순서 중요: bold → italic → strikethrough → underline 순으로 중첩
    if (annotations.bold) {
      node = <strong key={`bold-${index}`}>{node}</strong>
    }
    if (annotations.italic) {
      node = <em key={`italic-${index}`}>{node}</em>
    }
    if (annotations.strikethrough) {
      node = <s key={`strike-${index}`}>{node}</s>
    }
    if (annotations.underline) {
      node = <u key={`underline-${index}`}>{node}</u>
    }

    // 링크가 있는 경우 a 태그로 감싸기
    if (href) {
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-4 hover:opacity-80"
        >
          {node}
        </a>
      )
    }

    return <span key={index}>{node}</span>
  })
}

// 단일 Notion 블록을 JSX로 변환
// 지원하지 않는 블록 타입은 null 반환하여 조용히 무시
export function renderBlock(block: BlockObjectResponse): React.ReactNode {
  switch (block.type) {
    case "paragraph": {
      const text = block.paragraph.rich_text
      // 빈 단락은 시각적 간격을 위해 빈 p 태그로 렌더링
      if (text.length === 0) {
        return <p key={block.id} className="my-2" />
      }
      return (
        <p key={block.id} className="my-4 leading-7 text-foreground">
          {renderRichText(text)}
        </p>
      )
    }

    case "heading_1":
      return (
        <h1
          key={block.id}
          className="mt-8 mb-4 text-3xl font-bold tracking-tight text-foreground"
        >
          {extractPlainText(block.heading_1.rich_text)}
        </h1>
      )

    case "heading_2":
      return (
        <h2
          key={block.id}
          className="mt-8 mb-3 text-2xl font-semibold tracking-tight text-foreground"
        >
          {extractPlainText(block.heading_2.rich_text)}
        </h2>
      )

    case "heading_3":
      return (
        <h3
          key={block.id}
          className="mt-6 mb-2 text-xl font-semibold tracking-tight text-foreground"
        >
          {extractPlainText(block.heading_3.rich_text)}
        </h3>
      )

    case "bulleted_list_item":
      return (
        <li key={block.id} className="my-1 ml-4 list-disc leading-7">
          {renderRichText(block.bulleted_list_item.rich_text)}
        </li>
      )

    case "numbered_list_item":
      return (
        <li key={block.id} className="my-1 ml-4 list-decimal leading-7">
          {renderRichText(block.numbered_list_item.rich_text)}
        </li>
      )

    case "code": {
      const code = extractPlainText(block.code.rich_text)
      const language = block.code.language
      return (
        // pre + code 구조로 코드 블록 렌더링 — 줄바꿈과 들여쓰기 보존
        <div key={block.id} className="my-6">
          <div className="flex items-center justify-between rounded-t-md border border-border bg-muted px-4 py-2">
            {/* 코드 블록 상단에 언어 표시 — 독자가 언어를 빠르게 파악 */}
            <span className="text-xs font-mono text-muted-foreground">
              {language}
            </span>
          </div>
          <pre className="overflow-x-auto rounded-b-md border border-t-0 border-border bg-muted p-4">
            <code className="font-mono text-sm leading-6 text-foreground">
              {code}
            </code>
          </pre>
        </div>
      )
    }

    case "image": {
      // 이미지 소스: external(외부 URL) 또는 file(Notion 업로드) 두 가지 타입
      const src =
        block.image.type === "external"
          ? block.image.external.url
          : block.image.file.url
      const caption =
        block.image.caption.length > 0
          ? extractPlainText(block.image.caption)
          : undefined

      return (
        <figure key={block.id} className="my-6">
          {/* next/image 대신 img 태그 사용 — Notion 외부 이미지 도메인이 가변적 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={caption ?? "블로그 이미지"}
            className="w-full rounded-md border border-border"
          />
          {caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              {caption}
            </figcaption>
          )}
        </figure>
      )
    }

    case "quote":
      return (
        <blockquote
          key={block.id}
          className="my-4 border-l-4 border-primary pl-4 text-muted-foreground italic"
        >
          {renderRichText(block.quote.rich_text)}
        </blockquote>
      )

    case "divider":
      return (
        <hr
          key={block.id}
          className="my-8 border-border"
        />
      )

    case "callout": {
      const icon =
        block.callout.icon?.type === "emoji"
          ? block.callout.icon.emoji
          : "💡"
      return (
        <div
          key={block.id}
          className="my-4 flex gap-3 rounded-md border border-border bg-muted p-4"
        >
          <span className="text-xl" aria-hidden="true">
            {icon}
          </span>
          <div className="flex-1 leading-7">
            {renderRichText(block.callout.rich_text)}
          </div>
        </div>
      )
    }

    // 지원하지 않는 블록 타입 — 조용히 무시
    default:
      return null
  }
}

// 블록 배열 전체를 JSX 배열로 변환
// 연속된 bulleted_list_item, numbered_list_item은 ul/ol로 그루핑
export function renderBlocks(blocks: BlockObjectResponse[]): React.ReactNode {
  const result: React.ReactNode[] = []
  let bulletedItems: React.ReactNode[] = []
  let numberedItems: React.ReactNode[] = []

  const flushBulleted = () => {
    if (bulletedItems.length > 0) {
      result.push(
        <ul key={`bulleted-${result.length}`} className="my-4 space-y-1">
          {bulletedItems}
        </ul>
      )
      bulletedItems = []
    }
  }

  const flushNumbered = () => {
    if (numberedItems.length > 0) {
      result.push(
        <ol key={`numbered-${result.length}`} className="my-4 space-y-1">
          {numberedItems}
        </ol>
      )
      numberedItems = []
    }
  }

  for (const block of blocks) {
    // 목록 항목이 연속될 때 그루핑, 다른 블록이 오면 flush
    if (block.type === "bulleted_list_item") {
      flushNumbered()
      bulletedItems.push(renderBlock(block))
    } else if (block.type === "numbered_list_item") {
      flushBulleted()
      numberedItems.push(renderBlock(block))
    } else {
      flushBulleted()
      flushNumbered()
      result.push(renderBlock(block))
    }
  }

  // 마지막 목록 항목 flush
  flushBulleted()
  flushNumbered()

  return result
}
