'use client'

import { ColumnDef } from '@tanstack/react-table'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'

export interface RiskCategory {
  id: string
  min_value: number
  max_value: number
  description: string
}

export const getColumns = (
  onEdit: (data: RiskCategory) => void,
  onDelete: (id: string) => void,
): ColumnDef<RiskCategory>[] => [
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
    accessorKey: 'min_value',
    header: 'Nilai Min',
  },
  {
    accessorKey: 'max_value',
    header: 'Nilai Max',
  },
  {
    accessorKey: 'description',
    header: 'Kategori Risiko',
  },
  {
    id: 'actions',
    header: 'Aksi',
    cell: ({ row }) => (
      <CellActions
        data={{ id: '1' }}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
        deleteConfirmationTitle="Hapus Kategori Risiko?"
        deleteConfirmationDescription="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        deleteConfirmationConfirmText="Hapus"
        deleteConfirmationCancelText="Batal"
      />
    ),
  },
]
