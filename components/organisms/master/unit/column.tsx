'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Check, Minus, PowerOff } from 'lucide-react'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'
import { Unit } from '@/types/master/unit'

export const getColumns = (
  onEdit: (data: Unit) => void,
  onDelete: (id: string) => void,
  onDetail: (data: Unit) => void,
  onToggleActive: (id: string) => void,
): ColumnDef<Unit>[] => [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'code',
    header: 'Kode unit',
  },
  {
    accessorKey: 'name',
    header: 'Unit',
  },
  {
    accessorKey: 'process_category',
    header: 'Kategori Proses',
  },
  {
    accessorKey: 'city',
    header: 'Kota',
  },
  {
    accessorKey: 'parent',
    header: 'Induk',
  },
  {
    accessorKey: 'is_active',
    header: 'Status',
    cell: ({ getValue }) => {
      const isActive = getValue() as boolean
      return (
        <div className="flex items-center justify-center">
          {isActive ? <Check className="text-success size-4" /> : <Minus className="size-3" />}
        </div>
      )
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <CellActions
        data={row.original}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
        onView={() => onDetail(row.original)}
        showView={true}
        actions={[
          {
            icon: PowerOff,
            label: row.original.is_active ? 'Nonaktifkan' : 'Aktifkan',
            className: row.original.is_active
              ? 'text-warning hover:text-action-warning'
              : 'text-success hover:text-action-success',
            onClick: () => {
              console.log('Toggle:', row.original.id)
            },
          },
        ]}
      />
    ),
  },
]
