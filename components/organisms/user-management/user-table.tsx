import { useMemo } from 'react'

import { Table } from '@/components/atoms'
import { UserData } from '@/types/user'

import { userColumns } from './columns'

interface UserTableProps {
  data: UserData[]
  pagination?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  onEdit?: (id: string) => void
  onView?: (id: string) => void
}

export function UserTable({ data, pagination, onPageChange, onEdit, onView }: UserTableProps) {
  const columns = useMemo(
    () => userColumns(onEdit || (() => {}), onView || (() => {})),
    [onEdit, onView],
  )

  return (
    <Table
      data={data}
      columns={columns}
      enablePagination={true}
      pageSize={pagination?.pageSize || 10}
      paginationInfo={pagination}
      onPageChange={onPageChange}
    />
  )
}
