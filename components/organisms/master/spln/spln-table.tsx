'use client'

import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { Spln } from '@/types/master/spln'

import { getColumns } from './columns'

interface SplnTableProps {
  data: Spln[]
  pagination: {
    currentPage: number
    totalPage: number
    size: number
    totalData: number
  }
  onPageChange: (page: number) => void
  rowSelection: RowSelectionState
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (item: Spln) => void
  onDelete?: (id: string) => void
}

export function SplnTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
}: SplnTableProps) {
  const columns = useMemo(() => getColumns(onEdit, onDelete || (() => {})), [onEdit, onDelete])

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
