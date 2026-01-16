import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'

import { soalColumns } from './columns'

interface SoalTableProps {
  data: Soal[]
  pagination?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  rowSelection: Record<string, boolean>
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (data: Soal) => void
  onDelete?: (id: string) => void
}

export function SoalTable({
  data,
  pagination,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
}: SoalTableProps) {
  const columns = useMemo(() => soalColumns(onEdit, onDelete || (() => {})), [onEdit, onDelete])

  return (
    <Table
      data={data}
      columns={columns}
      enablePagination={true}
      enableRowSelection={true}
      pageSize={pagination?.pageSize || 10}
      paginationInfo={pagination}
      onRowSelectionChange={onRowSelectionChange}
      state={{ rowSelection }}
    />
  )
}
