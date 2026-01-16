'use client'

import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { RiskCategory } from '@/types/master/risk-category'

import { getColumns } from './column'

interface RiskCategoryTableProps {
  data: RiskCategory[]
  pagination: {
    currentPage: number
    totalPage: number
    size: number
    totalData: number
  }
  onPageChange: (page: number) => void
  rowSelection: RowSelectionState
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (item: RiskCategory) => void
  onDelete: (id: string) => void
}

export function RiskCategoryTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
}: RiskCategoryTableProps) {
  const columns = useMemo(() => getColumns(onEdit, onDelete), [onEdit, onDelete])

  return (
    <div className="w-full">
      <Table
        data={data}
        columns={columns}
        enableRowSelection={true}
        onRowSelectionChange={onRowSelectionChange}
        state={{ rowSelection }}
        enablePagination={true}
        onPageChange={onPageChange}
        paginationInfo={{
          currentPage: pagination.currentPage,
          totalPage: pagination.totalPage,
          totalData: pagination.totalData,
          pageSize: pagination.size,
        }}
      />
    </div>
  )
}
