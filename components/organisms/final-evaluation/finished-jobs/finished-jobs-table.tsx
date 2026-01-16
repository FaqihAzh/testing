'use client'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { FinishedJobs } from '@/types/finished-jobs'

import { columns } from './columns'

interface PaginationInfo {
  currentPage: number
  totalPage: number
  totalData: number
  pageSize: number
}

interface FinishedJobsTableProps {
  data: FinishedJobs[]
  pagination?: PaginationInfo
  onPageChange?: (page: number) => void
  rowSelection?: RowSelectionState
  onRowSelectionChange?: OnChangeFn<RowSelectionState>
}

export const FinishedJobsTable = ({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
}: FinishedJobsTableProps) => {
  return (
    <div className="w-full">
      <Table
        data={data}
        columns={columns}
        enablePagination={!!pagination}
        pageSize={pagination?.pageSize || 10}
        emptyMessage="Belum ada data pekerjaan selesai"
        paginationInfo={pagination}
        onPageChange={onPageChange}
        enableRowSelection={!!onRowSelectionChange}
        onRowSelectionChange={onRowSelectionChange}
        state={{ rowSelection }}
      />
    </div>
  )
}
