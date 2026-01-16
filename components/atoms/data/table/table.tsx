/* eslint-disable react-hooks/incompatible-library */
'use client'

import React, { useState } from 'react'

import {
  ColumnDef,
  ExpandedState,
  OnChangeFn,
  Row,
  RowSelectionState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react'

import { PaginationController } from '@/components/molecules/pagination/pagination'
import { cn } from '@/lib'

export interface TableProps<TData> {
  data: TData[]
  columns: ColumnDef<TData>[]
  onRowClick?: (row: Row<TData>) => void
  onRowSelectionChange?: OnChangeFn<RowSelectionState>
  enableSorting?: boolean
  enableFiltering?: boolean
  enablePagination?: boolean
  pageSize?: number
  enableRowSelection?: boolean
  getSubRows?: (row: TData) => TData[] | undefined
  className?: string
  emptyMessage?: string
  maxHeight?: string
  paginationInfo?: {
    currentPage: number
    totalPage: number
    totalData: number
    pageSize: number
  }
  onPageChange?: (page: number) => void
  state?: {
    rowSelection?: RowSelectionState
  }
}

const Table = <TData extends object>({
  data,
  columns,
  onRowClick,
  onRowSelectionChange,
  enableSorting = true,
  enableFiltering = false,
  enablePagination = false,
  pageSize = 10,
  enableRowSelection = false,
  getSubRows,
  className,
  emptyMessage = 'No data available',
  maxHeight = '600px',
  paginationInfo,
  onPageChange,
  state: externalState,
}: TableProps<TData>) => {
  const [sorting, setSorting] = useState<SortingState>([])
  const [expanded, setExpanded] = useState<ExpandedState>({})
  const [globalFilter, setGlobalFilter] = useState('')
  const [internalRowSelection, setInternalRowSelection] = useState<RowSelectionState>({})
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize,
  })

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getSubRows ? getExpandedRowModel() : undefined,
    getSubRows,
    manualPagination: !!paginationInfo,
    pageCount: paginationInfo?.totalPage,
    state: {
      sorting,
      expanded,
      globalFilter,
      rowSelection: externalState?.rowSelection ?? internalRowSelection,
      pagination: paginationInfo
        ? { pageIndex: paginationInfo.currentPage, pageSize: paginationInfo.pageSize }
        : pagination,
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onExpandedChange: setExpanded,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: onRowSelectionChange || setInternalRowSelection,
    enableRowSelection,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getRowId: (row: any) => row.id || row.uuid || row.index,
    initialState: {
      pagination: {
        pageSize,
      },
    },
  })

  const { pageIndex, pageSize: statePageSize } = table.getState().pagination

  const startRange = data.length > 0 ? pageIndex * statePageSize + 1 : 0
  const endRange = Math.min(
    startRange + table.getRowModel().rows.length - 1,
    paginationInfo?.totalData ?? data.length,
  )

  return (
    <div
      className={cn(
        'flex w-full flex-col rounded-xl border border-border-primary bg-white shadow-sm overflow-hidden',
        className,
      )}
    >
      {enableFiltering && (
        <div className="p-4 border-b border-border-primary">
          <div className="relative max-w-xs">
            <input
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search data..."
              className="flex h-10 w-full rounded-lg border border-border-primary bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>
      )}

      <div className="w-full overflow-x-auto overflow-y-auto" style={{ maxHeight }}>
        <table className="w-full text-sm border-separate border-spacing-0 min-w-[600px]">
          <thead className="sticky top-0 z-10 bg-gray-50/80 backdrop-blur-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="h-12 px-4 text-left align-middle font-bold text-text-primary border-b border-border-primary whitespace-nowrap"
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={cn(
                          'flex items-center gap-2 group',
                          header.column.getCanSort() && 'cursor-pointer select-none',
                          header.column.getIsSorted() && 'text-primary',
                        )}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {enableSorting && header.column.getCanSort() && (
                          <span className="shrink-0">
                            {header.column.getIsSorted() === 'asc' ? (
                              <ChevronUp className="size-4 text-primary" />
                            ) : header.column.getIsSorted() === 'desc' ? (
                              <ChevronDown className="size-4 text-primary" />
                            ) : (
                              <ChevronsUpDown className="size-4 text-text-secondary opacity-0 group-hover:opacity-100" />
                            )}
                          </span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <React.Fragment key={row.id}>
                  <tr
                    data-state={row.getIsSelected() && 'selected'}
                    className={cn(
                      'group transition-colors hover:bg-gray-50/50',
                      row.getIsSelected() && 'bg-success-bg/60 hover:bg-success-bg/80',
                      onRowClick && 'cursor-pointer',
                    )}
                    onClick={(e) => {
                      const target = e.target as HTMLElement
                      if (target.closest('input[type="checkbox"]')) return
                      onRowClick?.(row)
                    }}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="p-4 align-middle border-b border-border-primary text-text-secondary group-last:border-0"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-32 text-center text-text-secondary italic"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {enablePagination && (
        <div className="flex flex-col-reverse gap-3 md:gap-0 md:flex-row items-center justify-center md:justify-between p-4 border-t border-border-primary bg-white">
          <div className="text-xs text-text-secondary">
            Menampilkan{' '}
            <span className="font-semibold text-text-primary">
              {startRange} - {endRange}
            </span>{' '}
            dari{' '}
            <span className="font-semibold text-text-primary">
              {paginationInfo ? paginationInfo.totalData : data.length}
            </span>{' '}
            data
          </div>

          <PaginationController
            currentPage={pageIndex + 1}
            totalPages={table.getPageCount()}
            onPageChange={(page) => {
              if (onPageChange) {
                onPageChange(page - 1)
              } else {
                table.setPageIndex(page - 1)
              }
            }}
            maxVisible={5}
            className="w-auto mx-0"
          />
        </div>
      )}
    </div>
  )
}

Table.displayName = 'Table'
export { Table }
