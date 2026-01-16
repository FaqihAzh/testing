'use client'

import { ColumnDef } from '@tanstack/react-table'
import { Lock } from 'lucide-react'

import { Badge, type BadgeProps } from '@/components/atoms'
import { FinishedJobs } from '@/types/finished-jobs'

import { CellAction } from './cell-action'

const RISK_VARIANT_MAP: Record<string, BadgeProps['variant']> = {
  'Risiko Moderat': 'warning',
  'Risiko Tinggi': 'destructive',
  'Risiko Sangat Tinggi': 'veryHigh',
  'Risiko Ekstrim': 'extreme',
  'Risiko Rendah': 'success',
}

export const columns: ColumnDef<FinishedJobs>[] = [
  {
    accessorKey: 'noSpk',
    header: 'NO SPK',
    cell: ({ row }) => (
      <div className="font-medium text-text-secondary">{row.getValue('noSpk')}</div>
    ),
  },
  {
    accessorKey: 'contractorName',
    header: 'KONTRAKTOR',
    cell: ({ row }) => (
      <div className="font-bold w-full min-w-37.5 text-text-primary">
        {row.getValue('contractorName')}
      </div>
    ),
  },
  {
    accessorKey: 'title',
    header: () => <div className="w-full min-w-37.5">JUDUL</div>,
    cell: ({ row }) => <div className="text-text-secondary">{row.getValue('title')}</div>,
  },
  {
    accessorKey: 'unit',
    header: () => <div className="w-full min-w-37.5">UNIT</div>,
    cell: ({ row }) => <div className="text-text-secondary">{row.getValue('unit')}</div>,
  },
  {
    accessorKey: 'status',
    header: 'STATUS PEKERJAAN',
    cell: ({ row }) => {
      return (
        <div className="flex w-full">
          <Badge
            variant="success"
            className="w-full whitespace-nowrap gap-2 items-center justify-center py-1"
          >
            Selesai & Ditutup
            <Lock className="h-3 w-3" />
          </Badge>
        </div>
      )
    },
  },
  {
    accessorKey: 'startDate',
    header: () => <div className="w-24">TGL MULAI</div>,
    cell: ({ row }) => <div className="text-text-secondary">{row.getValue('startDate')}</div>,
  },
  {
    accessorKey: 'endDate',
    header: () => <div className="w-24">TGL AKHIR</div>,
    cell: ({ row }) => <div className="text-text-secondary">{row.getValue('endDate')}</div>,
  },
  {
    accessorKey: 'riskLevel',
    header: () => <div className="w-full min-w-24 text-center">RISIKO</div>,
    cell: ({ row }) => {
      const risk = row.original.riskLevel
      const variant = RISK_VARIANT_MAP[risk] || 'secondary'

      return (
        <Badge variant={variant} className="w-full justify-center">
          {risk}
        </Badge>
      )
    },
  },
  {
    id: 'actions',
    header: () => <div className="text-center w-full">ACTIONS</div>,
    cell: ({ row }) => (
      <div className="flex w-full justify-center items-center">
        <CellAction data={row.original} />
      </div>
    ),
  },
]
