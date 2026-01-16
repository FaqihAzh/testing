'use client'

import { ColumnDef } from '@tanstack/react-table'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'
import { Spln } from '@/types/master/spln'

export const getColumns = (
  onEdit: (data: Spln) => void,
  onDelete: (id: string) => void,
): ColumnDef<Spln>[] => [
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
    accessorKey: 'name',
    header: 'Nama',
  },
  {
    accessorKey: 'description',
    header: 'Keterangan',
  },
  {
    accessorKey: 'start_date',
    header: 'Periode awal',
  },
  {
    accessorKey: 'end_date',
    header: 'Periode akhir',
  },
  {
    accessorKey: 'attachment',
    header: 'Lampiran',
    cell: ({ getValue }) => {
      const url = getValue() as string
      if (!url) return '-'
      return (
        <a href={url} target="_blank" rel="noreferrer" className="text-primary hover:underline">
          Lihat Dokumen
        </a>
      )
    },
  },
  {
    id: 'actions',
    header: 'Aksi',
    cell: ({ row }) => (
      <CellActions
        data={row.original}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
      />
    ),
  },
]
