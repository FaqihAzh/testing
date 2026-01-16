'use client'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { FinalEvaluation } from '@/types/final-evaluation'

import { columns } from './columns'

interface PaginationInfo {
  currentPage: number
  totalPage: number
  totalData: number
  pageSize: number
}

interface FinalEvaluationTableProps {
  data: FinalEvaluation[]
  pagination?: PaginationInfo
  onPageChange?: (page: number) => void
  rowSelection?: RowSelectionState
  onRowSelectionChange?: OnChangeFn<RowSelectionState>
  onEdit?: (data: FinalEvaluation) => void
  onDelete?: (id: string) => void
  onDetail?: (data: FinalEvaluation) => void
}

export const FinalEvaluationTable = ({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
  onDetail,
}: FinalEvaluationTableProps) => {
  return (
    <div className="w-full">
      <Table
        data={data}
        columns={columns}
        enablePagination={!!pagination}
        pageSize={pagination?.pageSize || 10}
        emptyMessage="Belum ada data evaluasi final"
        paginationInfo={pagination}
        onPageChange={onPageChange}
        enableRowSelection={!!onRowSelectionChange}
        onRowSelectionChange={onRowSelectionChange}
        state={{ rowSelection }}
      />
    </div>
  )
}
