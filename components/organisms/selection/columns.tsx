'use client'

import { ColumnDef } from '@tanstack/react-table'

import { Badge, Checkbox } from '@/components/atoms'
import { CellActions } from '@/components/molecules'
import { Selection } from '@/types/selection'

export const getColumns = (
  onEdit: (data: Selection) => void,
  onDelete: (id: string) => void,
  onDetail: (data: Selection) => void,
): ColumnDef<Selection>[] => [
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
    accessorKey: 'spk_no',
    header: 'No Kontrak/SPK',
  },
  {
    accessorKey: 'contractor',
    header: 'Kontraktor',
  },
  {
    accessorKey: 'contract_title',
    header: 'Judul',
  },
  {
    accessorKey: 'work_unit',
    header: 'Unit',
  },
  {
    accessorKey: 'work_status',
    header: () => <div className="w-full min-w-35">Status Pekerjaan</div>,
    cell: ({ row }) => {
      const status = row.getValue('work_status') as string
      return <Badge variant="statOnProgress">{status}</Badge>
    },
  },
  {
    accessorKey: 'start_date',
    header: 'Tgl mulai',
  },
  {
    accessorKey: 'end_date',
    header: 'Tgl akhir',
  },
  {
    accessorKey: 'swa',
    header: 'SWA',
    cell: ({ row }) => {
      const swa = row.getValue('swa') as number
      return swa === 1 ? <Badge variant="success">Yes</Badge> : <Badge variant="outline">No</Badge>
    },
  },
  {
    accessorKey: 'risk_category',
    header: () => <div className="w-full min-w-31 pl-5 text-center">Risiko</div>,
    cell: ({ row }) => {
      const risk = row.getValue('risk_category') as string
      let variant: 'destructive' | 'warning' | 'success' | 'extreme' | 'veryHigh' = 'success'

      if (risk.toLowerCase().includes('ekstrem')) variant = 'extreme'
      else if (risk.toLowerCase().includes('sangat tinggi')) variant = 'veryHigh'
      else if (risk.toLowerCase().includes('tinggi')) variant = 'destructive'
      else if (risk.toLowerCase().includes('moderat')) variant = 'warning'

      return (
        <Badge variant={variant} className="w-full">
          {risk}
        </Badge>
      )
    },
  },
  {
    id: 'actions',
    header: () => <div className="text-center w-full flex justify-center">Aksi</div>,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <CellActions
          data={{ id: '1' }}
          onEdit={() => onEdit(row.original)}
          onDelete={() => onDelete(row.original.id)}
          onView={() => onDetail(row.original)}
          showView
          deleteConfirmationTitle="Hapus Data Seleksi"
          deleteConfirmationDescription="Apakah anda yakin ingin menghapus data seleksi ini? Data yang dihapus tidak dapat dikembalikan."
          deleteConfirmationConfirmText="Hapus"
          deleteConfirmationCancelText="Batal"
        />
      </div>
    ),
  },
]
