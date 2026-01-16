import { ColumnDef } from '@tanstack/react-table'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'

export const privacyColumns = (
  onEdit: (data: PrivacyPolicy) => void,
  onDelete: (id: string) => void,
): ColumnDef<PrivacyPolicy>[] => [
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
    accessorKey: 'title',
    header: 'Judul',
  },
  {
    accessorKey: 'description',
    header: 'Deskripsi',
  },
  {
    accessorKey: 'sequence',
    header: 'Urutan',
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
