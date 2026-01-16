import { ColumnDef } from '@tanstack/react-table'
import { Check, Minus } from 'lucide-react'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'
import { Email } from '@/types/master/email'

export const emailColumns = (
  onEdit: (data: Email) => void,
  onDelete: (id: string) => void,
): ColumnDef<Email>[] => [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onChange={(checked) => table.toggleAllPageRowsSelected(!!checked)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onChange={(checked) => row.toggleSelected(!!checked)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'type',
    header: 'Jenis',
  },
  {
    accessorKey: 'body',
    header: 'Isi',
  },
  {
    accessorKey: 'is_show',
    header: 'Aktif',
    cell: ({ row }) => (
      <div className="items-center">
        {row.original.is_active ? (
          <Check className="text-success size-4" />
        ) : (
          <Minus className="size-3" />
        )}
      </div>
    ),
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <CellActions
        data={row.original}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
      />
    ),
  },
]
