'use client'

import { useMemo } from 'react'

import { OnChangeFn, RowSelectionState } from '@tanstack/react-table'

import { Table } from '@/components/atoms'
import { Contractor } from '@/types/contractor'

import { getColumns } from './column'

interface ContractorTableProps {
  data: Contractor[]
  pagination: {
    currentPage: number
    totalPage: number
    size: number
    totalData: number
  }
  onPageChange: (page: number) => void
  rowSelection: RowSelectionState
  onRowSelectionChange: OnChangeFn<RowSelectionState>
  onEdit: (item: Contractor) => void
  onDelete: (id: string) => void
  onDetail: (item: Contractor) => void
  onResendEmail: (id: string) => void
}

export function ContractorTable({
  data,
  pagination,
  onPageChange,
  rowSelection,
  onRowSelectionChange,
  onEdit,
  onDelete,
  onDetail,
  onResendEmail,
}: ContractorTableProps) {
  const columns = useMemo(
    () => getColumns(onEdit, onDelete, onDetail, onResendEmail),
    [onEdit, onDelete, onDetail, onResendEmail],
  )

  return (
    <div className="w-full overflow-x-auto">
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
