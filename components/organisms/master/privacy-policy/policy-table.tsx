import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'

import { privacyColumns } from './columns'

interface PolicyTableProps {
  data: PrivacyPolicy[]
  pagination?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  rowSelection: Record<string, boolean>
  onRowSelectionChange: OnChangeFn<RowSelectionState>

  onEdit?: (item: PrivacyPolicy) => void
  onDelete?: (id: string) => void
}

export function PolicyTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onDelete,
  onEdit,
}: PolicyTableProps) {
  const columns = useMemo(
    () => privacyColumns(onEdit || (() => {}), onDelete || (() => {})),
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
