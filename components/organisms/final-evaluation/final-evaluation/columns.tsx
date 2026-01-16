'use client'

import { ColumnDef } from '@tanstack/react-table'

import { Badge, type BadgeProps } from '@/components/atoms'
import { FinalEvaluation, FinalEvaluationStatus } from '@/types/final-evaluation'

import { CellAction } from './cell-action'

const STATUS_CONFIG: Record<
  FinalEvaluationStatus,
  { label: string; variant: BadgeProps['variant'] }
> = {
  PERLU_FINAL_EVALUATION: {
    label: 'PERLU FINAL EVALUATION',
    variant: 'statOnProgress',
  },
  MENUNGGU_VALIDASI_AKHIR: {
    label: 'MENUNGGU VALIDASI AKHIR',
    variant: 'statWaiting',
  },
  FINAL_EVALUATION_SELESAI: {
    label: 'FINAL EVALUATION SELESAI',
    variant: 'statFinal',
  },
}

const RISK_VARIANT_MAP: Record<string, BadgeProps['variant']> = {
  'Risiko Moderat': 'warning',
  'Risiko Tinggi': 'destructive',
  'Risiko Sangat Tinggi': 'veryHigh',
  'Risiko Ekstrim': 'extreme',
  'Risiko Rendah': 'success',
}

export const columns: ColumnDef<FinalEvaluation>[] = [
  {
    accessorKey: 'noSpk',
    header: 'NO SPK',
  },
  {
    accessorKey: 'contractorName',
    header: 'KONTRAKTOR',
    cell: ({ row }) => (
      <div className="font-medium w-full min-w-37.5">{row.getValue('contractorName')}</div>
    ),
  },
  {
    accessorKey: 'title',
    header: () => <div className="w-full min-w-37.5">NAMA PEKERJAAN</div>,
  },
  {
    accessorKey: 'unit',
    header: () => <div className="w-full min-w-37.5">UNIT</div>,
  },
  {
    accessorKey: 'status',
    header: 'STATUS PEKERJAAN',
    cell: ({ row }) => {
      const status = row.original.status
      const config = STATUS_CONFIG[status] || { label: status, variant: 'secondary' }

      return (
        <div className="flex w-full flex-col gap-1.5">
          <Badge variant={config.variant} className="w-full whitespace-nowrap">
            {config.label}
          </Badge>
          {row.original.statusDescription && (
            <span className="text-[10px] text-text-secondary italic leading-tight px-1">
              {row.original.statusDescription}
            </span>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: 'startDate',
    header: 'TGL MULAI',
  },
  {
    accessorKey: 'endDate',
    header: 'TGL AKHIR',
  },
  {
    accessorKey: 'riskLevel',
    header: () => <div className="w-full min-w-31 text-center">RISIKO</div>,
    cell: ({ row }) => {
      const risk = row.original.riskLevel
      const variant = RISK_VARIANT_MAP[risk] || 'secondary'

      return (
        <Badge variant={variant} className="w-full">
          {risk}
        </Badge>
      )
    },
  },
  {
    id: 'actions',
    header: () => <div className="text-center w-full">AKSI</div>,
    cell: ({ row }) => (
      <div className="flex w-full justify-center items-center">
        <CellAction data={row.original} />
      </div>
    ),
  },
]
