'use client'

import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { Unit } from '@/types/master/unit'

import { getColumns } from './column'

interface UnitTableProps {
  data: Unit[]
  pagination: {
    currentPage: number
    totalPage: number
    size: number
    totalData: number
  }
  onPageChange: (page: number) => void
  rowSelection: RowSelectionState
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (item: Unit) => void
  onDelete: (id: string) => void
  onDetail: (item: Unit) => void
  onToggleActive: (id: string) => void
}

export function UnitTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
  onDetail,
  onToggleActive,
}: UnitTableProps) {
  const columns = useMemo(
    () => getColumns(onEdit, onDelete, onDetail, onToggleActive),
    [onEdit, onDelete, onDetail, onToggleActive],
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
      />
    </div>
  )
}
