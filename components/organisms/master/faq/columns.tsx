import { ColumnDef } from '@tanstack/react-table'
import { Check, Minus } from 'lucide-react'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'

export const faqColumns = (
  onEdit: (data: Faq) => void,
  onDelete: (id: string) => void,
): ColumnDef<Faq>[] => [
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
    accessorKey: 'sequence',
    header: 'Urutan',
  },
  {
    accessorKey: 'question',
    header: 'Pertanyaan',
  },
  {
    accessorKey: 'answer',
    header: 'Jawaban',
  },
  {
    accessorKey: 'is_show',
    header: 'Tampil',
    cell: ({ row }) => (
      <div className="items-center">
        {row.original.is_show === true ? (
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
        onEdit={onEdit}
        onDelete={onDelete ? () => onDelete(row.original.id) : undefined}
        deleteConfirmationTitle="Hapus FAQ?"
        deleteConfirmationDescription="Apakah Anda yakin ingin menghapus FAQ ini? Tindakan ini tidak dapat dibatalkan."
      />
    ),
  },
]
