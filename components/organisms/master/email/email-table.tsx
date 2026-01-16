import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'

import { emailColumns } from './columns'

interface EmailTableProps {
  data: Email[]
  pagination?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  rowSelection: Record<string, boolean>
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit?: (data: Email) => void
  onDelete?: (id: string) => void
}

export function EmailTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
}: EmailTableProps) {
  const columns = useMemo(
    () => emailColumns(onEdit || (() => {}), onDelete || (() => {})),
    [onEdit, onDelete],
  )

  return (
    <Table
      data={data}
      columns={columns}
      enablePagination={true}
      enableRowSelection={true}
      pageSize={pagination?.pageSize || 10}
      paginationInfo={pagination}
      onPageChange={onPageChange}
      onRowSelectionChange={onRowSelectionChange}
      state={{ rowSelection }}
    />
  )
}
