'use client'

import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { Selection } from '@/types/selection'

import { getColumns } from './columns'

interface SelectionTableProps {
  data: Selection[]
  pagination: {
    currentPage: number
    totalPage: number
    size: number
    totalData: number
  }
  onPageChange: (page: number) => void
  rowSelection: RowSelectionState
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (item: Selection) => void
  onDelete: (id: string) => void
  onDetail: (item: Selection) => void
}

export function SelectionTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
  onDetail,
}: SelectionTableProps) {
  const columns = useMemo(
    () => getColumns(onEdit, onDelete, onDetail),
    [onEdit, onDelete, onDetail],
  )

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
        onRowClick={(row) => onDetail(row.original)}
      />
    </div>
  )
}
