'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Mail } from 'lucide-react'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'
import { Contractor } from '@/types/contractor'

export const getColumns = (
  onEdit: (data: Contractor) => void,
  onDelete: (id: string) => void,
  onDetail: (data: Contractor) => void,
  onResendEmail: (id: string) => void,
): ColumnDef<Contractor>[] => [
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
    accessorKey: 'company_name',
    header: 'Nama perusahaan',
  },
  {
    accessorKey: 'npwp',
    header: 'NPWP',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'director_name',
    header: 'Nama direktur',
  },
  {
    accessorKey: 'phone',
    header: 'Telp',
  },
  {
    accessorKey: 'unit',
    header: 'Unit',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    id: 'actions',
    header: () => <div className="text-center w-full flex justify-center">Aksi</div>,
    cell: ({ row }) => (
      <CellActions
        data={{ id: '1' }}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
        onView={() => onDetail(row.original)}
        showView
        deleteConfirmationTitle="Hapus Kontraktor"
        deleteConfirmationDescription="Apakah anda yakin ingin menghapus data kontraktor ini? Data yang dihapus tidak dapat dikembalikan."
        actions={[
          {
            label: 'Resend Email',
            icon: Mail,
            onClick: () => onResendEmail(row.original.id),
            className: 'text-warning hover:bg-warning-bg!',
          },
        ]}
      />
    ),
  },
]
