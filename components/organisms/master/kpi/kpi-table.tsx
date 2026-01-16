import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { KpiData } from '@/types/master/kpi'

import { kpiColumns } from './columns'

interface KpiTableProps {
  data: Kpi[]
  pagination?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  rowSelection: Record<string, boolean>
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (data: KpiData) => void
  onDelete?: (id: string) => void
}

export function KpiTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
}: KpiTableProps) {
  const columns = useMemo(() => kpiColumns(onEdit, onDelete || (() => {})), [onEdit, onDelete])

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
