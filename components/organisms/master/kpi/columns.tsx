import { ColumnDef } from '@tanstack/react-table'

import { Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'

export const kpiColumns = (
  onEdit: (data: KpiFormData) => void,
  onDelete: (id: string) => void,
): ColumnDef<Kpi>[] => [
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
  { accessorKey: 'criteria', header: 'Kriteria' },
  { accessorKey: 'indicator', header: 'Indikator' },
  { accessorKey: 'max_score', header: 'Max Score' },
  { accessorKey: 'piece', header: 'Satuan' },
  { accessorKey: 'polarity', header: 'Polaritas' },
  { accessorKey: 'parent_id', header: 'Parent' },
  { accessorKey: 'spln_type', header: 'SPLN' },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <CellActions
        data={row.original}
        onEdit={() => onEdit(row.original)}
        onDelete={() => onDelete(row.original.id)}
        deleteConfirmationTitle="Hapus KPI?"
        deleteConfirmationDescription="Apakah Anda yakin ingin menghapus KPI ini? Tindakan ini tidak dapat dibatalkan."
      />
    ),
  },
]
