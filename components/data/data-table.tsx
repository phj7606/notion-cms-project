"use client"

// 제네릭 데이터 테이블 컴포넌트
// TData 타입 파라미터로 어떤 데이터 구조도 타입 안전하게 지원
// 정렬, 빈 상태, 스켈레톤 로딩을 기본 내장
import { useState } from "react"
import { ChevronUp, ChevronDown, ChevronsUpDown, FileX } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/common/empty-state"
import { cn } from "@/lib/utils"
import type { TableColumn } from "@/types"

interface DataTableProps<TData> {
  // 컬럼 정의 배열
  columns: TableColumn<TData>[]
  // 테이블에 표시할 데이터 배열
  data: TData[]
  // 로딩 상태 — true일 때 스켈레톤 표시
  isLoading?: boolean
  // 빈 상태 메시지 커스터마이징
  emptyMessage?: string
  emptyDescription?: string
  className?: string
  // 각 행의 고유 키 반환 함수 — 정렬/필터링 시 React가 DOM을 올바르게 재사용하도록 보장
  // 미지정 시 인덱스를 fallback으로 사용하므로, 정렬이 있는 경우 반드시 지정 권장
  getRowKey?: (row: TData, index: number) => string | number
}

// 정렬 방향 타입
type SortDirection = "asc" | "desc" | null

// 정렬 아이콘 컴포넌트 — DataTable 외부에 정의하여 렌더링마다 재생성되지 않도록 최적화
// 내부에 정의하면 React가 매 렌더링마다 새 컴포넌트 타입으로 인식해 불필요한 언마운트/마운트 발생
function SortIcon({
  columnKey,
  sortKey,
  sortDirection,
}: {
  columnKey: string
  sortKey: string | null
  sortDirection: SortDirection
}) {
  if (sortKey !== columnKey) {
    return <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground/50" />
  }
  if (sortDirection === "asc") {
    return <ChevronUp className="h-3.5 w-3.5" />
  }
  return <ChevronDown className="h-3.5 w-3.5" />
}

export function DataTable<TData>({
  columns,
  data,
  isLoading = false,
  emptyMessage = "데이터가 없습니다",
  emptyDescription = "표시할 데이터가 없습니다.",
  className,
  getRowKey,
}: DataTableProps<TData>) {
  // 현재 정렬 기준 컬럼 키와 방향 상태
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>(null)

  // 컬럼 헤더 클릭 시 정렬 방향 순환: null → asc → desc → null
  const handleSort = (key: string) => {
    if (sortKey !== key) {
      setSortKey(key)
      setSortDirection("asc")
    } else if (sortDirection === "asc") {
      setSortDirection("desc")
    } else if (sortDirection === "desc") {
      setSortKey(null)
      setSortDirection(null)
    }
  }

  // 정렬 상태에 따라 데이터 정렬
  // 원본 data를 변경하지 않도록 spread로 복사 후 sort
  const sortedData = [...data].sort((a, b) => {
    if (!sortKey || !sortDirection) return 0
    const aVal = a[sortKey as keyof TData]
    const bVal = b[sortKey as keyof TData]
    if (aVal === undefined || bVal === undefined) return 0
    const comparison = String(aVal).localeCompare(String(bVal))
    return sortDirection === "asc" ? comparison : -comparison
  })

  return (
    <div className={cn("rounded-md border", className)}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead
                key={String(column.key)}
                className={cn(
                  column.sortable && "cursor-pointer select-none",
                  "hover:bg-muted/50 transition-colors"
                )}
                onClick={column.sortable ? () => handleSort(String(column.key)) : undefined}
              >
                <div className="flex items-center gap-1.5">
                  {column.header}
                  {/* 정렬 가능한 컬럼에만 정렬 아이콘 표시 */}
                  {column.sortable && (
                    <SortIcon
                      columnKey={String(column.key)}
                      sortKey={sortKey}
                      sortDirection={sortDirection}
                    />
                  )}
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* 로딩 상태: 스켈레톤 행 5개 표시 */}
          {isLoading && (
            Array.from({ length: 5 }).map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {columns.map((column) => (
                  <TableCell key={String(column.key)}>
                    <Skeleton className="h-4 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}

          {/* 데이터 행 */}
          {!isLoading && sortedData.length > 0 && (
            sortedData.map((row, rowIndex) => (
              // getRowKey로 고유 키 사용 — 정렬 시 React가 DOM을 올바르게 재사용
              // 미지정 시 인덱스 fallback (정렬 없는 정적 테이블에서만 안전)
              <TableRow key={getRowKey ? getRowKey(row, rowIndex) : rowIndex} className="hover:bg-muted/30">
                {columns.map((column) => (
                  <TableCell key={String(column.key)}>
                    {/* 커스텀 cell 렌더러가 있으면 사용, 없으면 raw 값 표시 */}
                    {column.cell
                      ? column.cell(row)
                      : String(row[column.key as keyof TData] ?? "")}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}

          {/* 빈 상태: 데이터가 없을 때 EmptyState 컴포넌트 표시 */}
          {!isLoading && sortedData.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-48 text-center"
              >
                <EmptyState
                  icon={FileX}
                  title={emptyMessage}
                  description={emptyDescription}
                />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
