import { ColumnDef } from '@tanstack/react-table'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'

export const soalColumns = (
  onEdit: (data: Soal) => void,
  onDelete: (id: string) => void,
): ColumnDef<Soal>[] => [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onChange={(checked) => table.toggleAllPageRowsSelected(!!checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onChange={(checked) => row.toggleSelected(!!checked)}
      />
    ),
  },
  { accessorKey: 'number', header: 'No' },
  { accessorKey: 'question', header: 'Soal' },
  { accessorKey: 'module', header: 'Jenis' },
  { accessorKey: 'description_1', header: 'Deskripsi' },
  { accessorKey: 'spln_type', header: 'SPLN' },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <CellActions
        data={row.original}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
        deleteConfirmationTitle="Hapus Soal?"
        deleteConfirmationDescription="Apakah Anda yakin ingin menghapus soal ini? Tindakan ini tidak dapat dibatalkan."
      />
    ),
  },
]
