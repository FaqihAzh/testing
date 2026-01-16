import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'

import { faqColumns } from './columns'

interface FaqTableProps {
  data: Faq[]
  pagination?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  rowSelection: Record<string, boolean>
  onRowSelectionChange: OnChangeFn<RowSelectionState>

  onEdit?: (item: Faq) => void
  onDelete?: (id: string) => void
}

export function FaqTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onDelete,
  onEdit,
}: FaqTableProps) {
  const columns = useMemo(
    () => faqColumns(onEdit || (() => {}), onDelete || (() => {})),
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
