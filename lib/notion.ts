// Notion API 클라이언트 초기화 및 데이터 접근 헬퍼 함수 모음
// 모든 Notion 데이터 접근은 이 파일을 통해 이루어져 단일 출처 원칙 유지
import { Client } from "@notionhq/client"
import type {
  PageObjectResponse,
  BlockObjectResponse,
  PartialBlockObjectResponse,
} from "@notionhq/client/build/src/api-endpoints"
import type { Post } from "@/types"

// 클라이언트를 함수 호출 시점에 생성하는 팩토리 함수
// 모듈 레벨에서 생성하면 빌드 단계에 환경변수 없는 경우 에러 발생
// 런타임(요청 처리 시점)에 환경변수를 확인하므로 빌드는 성공
function getNotionClient() {
  const apiKey = process.env.NOTION_API_KEY
  if (!apiKey) {
    throw new Error(
      "NOTION_API_KEY 환경변수가 설정되지 않았습니다. .env.local 파일을 확인하세요."
    )
  }
  return new Client({ auth: apiKey })
}

function getDatabaseId() {
  const dbId = process.env.NOTION_DATABASE_ID
  if (!dbId) {
    throw new Error(
      "NOTION_DATABASE_ID 환경변수가 설정되지 않았습니다. .env.local 파일을 확인하세요."
    )
  }
  return dbId
}

// Notion 페이지 객체를 앱 내부 Post 타입으로 변환하는 헬퍼
// Notion API 응답 구조가 변경되어도 이 함수만 수정하면 전체 반영 가능
function mapPageToPost(page: PageObjectResponse): Post {
  const props = page.properties

  // Title 속성 추출 — title 타입은 배열로 반환되므로 첫 번째 요소의 plain_text 사용
  const titleProp = props["Title"]
  const title =
    titleProp?.type === "title"
      ? (titleProp.title[0]?.plain_text ?? "제목 없음")
      : "제목 없음"

  // Category 속성 추출 — select 타입은 단일 값 반환
  const categoryProp = props["Category"]
  const category =
    categoryProp?.type === "select" ? (categoryProp.select?.name ?? "") : ""

  // Tags 속성 추출 — multi_select 타입은 배열로 반환
  const tagsProp = props["Tags"]
  const tags =
    tagsProp?.type === "multi_select"
      ? tagsProp.multi_select.map((tag) => tag.name)
      : []

  // Published 속성 추출 — date 타입은 start 필드에 ISO 8601 문자열 포함
  const publishedProp = props["Published"]
  const publishedAt =
    publishedProp?.type === "date" ? (publishedProp.date?.start ?? "") : ""

  // Status 속성 추출 — select 타입
  const statusProp = props["Status"]
  const status =
    statusProp?.type === "select"
      ? ((statusProp.select?.name ?? "초안") as Post["status"])
      : "초안"

  return {
    // Notion 페이지 ID를 slug로 사용 — URL 안전하고 고유성 보장
    id: page.id,
    title,
    category,
    tags,
    publishedAt,
    status,
  }
}

// 발행된 글 목록 조회
// Status = "발행됨" 필터로 초안 글은 외부에 노출되지 않음
// Published 날짜 기준 내림차순 정렬로 최신 글이 상단에 위치
export async function getPosts(): Promise<Post[]> {
  const notion = getNotionClient()
  const databaseId = getDatabaseId()

  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Status",
      select: {
        // "발행됨" 상태의 글만 조회 — 초안은 외부 노출 방지
        equals: "발행됨",
      },
    },
    sorts: [
      {
        property: "Published",
        direction: "descending",
      },
    ],
  })

  // PageObjectResponse만 추출 (PartialPageObjectResponse 제외)
  // properties 필드 존재 여부로 완전한 페이지 응답 구분
  return response.results
    .filter((page): page is PageObjectResponse => "properties" in page)
    .map(mapPageToPost)
}

// 특정 카테고리의 발행된 글 목록 조회
// 카테고리 페이지(/category/[category])에서 필터링에 활용
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const notion = getNotionClient()
  const databaseId = getDatabaseId()

  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      // AND 조건으로 발행 상태 + 카테고리 동시 필터링
      and: [
        {
          property: "Status",
          select: {
            equals: "발행됨",
          },
        },
        {
          property: "Category",
          select: {
            equals: category,
          },
        },
      ],
    },
    sorts: [
      {
        property: "Published",
        direction: "descending",
      },
    ],
  })

  return response.results
    .filter((page): page is PageObjectResponse => "properties" in page)
    .map(mapPageToPost)
}

// ID로 특정 글 조회
// slug(= Notion 페이지 ID)로 상세 페이지 렌더링 시 사용
export async function getPostById(id: string): Promise<Post | null> {
  const notion = getNotionClient()

  try {
    const page = await notion.pages.retrieve({ page_id: id })
    if ("properties" in page) {
      return mapPageToPost(page as PageObjectResponse)
    }
    return null
  } catch {
    // 존재하지 않는 ID 또는 권한 없는 페이지 — null 반환으로 404 처리
    return null
  }
}

// 특정 페이지의 블록 트리 조회
// Notion 페이지 본문은 블록 배열로 구성되며, NotionBlock 컴포넌트에서 렌더링
export async function getPageBlocks(
  pageId: string
): Promise<(BlockObjectResponse | PartialBlockObjectResponse)[]> {
  const notion = getNotionClient()

  const response = await notion.blocks.children.list({
    block_id: pageId,
    // page_size 최대값 100 — 페이지당 블록 수 제한
    page_size: 100,
  })

  return response.results
}

// 모든 발행된 글의 ID 목록 조회
// generateStaticParams()에서 SSG 경로 사전 생성 시 사용
// 빌드 시점에 모든 글 페이지를 정적으로 생성하여 빠른 응답 속도 확보
export async function getAllPostIds(): Promise<string[]> {
  const notion = getNotionClient()
  const databaseId = getDatabaseId()

  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: "Status",
      select: {
        equals: "발행됨",
      },
    },
    // ID만 필요하므로 페이지 크기 최대화하여 API 호출 최소화
    page_size: 100,
  })

  return response.results
    .filter((page): page is PageObjectResponse => "properties" in page)
    .map((page) => page.id)
}

// 모든 카테고리 목록 조회 (중복 제거)
// 카테고리 페이지의 generateStaticParams()에서 사용
export async function getAllCategories(): Promise<string[]> {
  const posts = await getPosts()
  const categories = posts
    .map((post) => post.category)
    .filter((category) => category !== "")

  // Set으로 중복 제거 후 배열로 변환
  return [...new Set(categories)]
}
