'use client'

import { ColumnDef } from '@tanstack/react-table'

import { cn } from '@/lib'
import { Job } from '@/types/master/jobs'

import { JobCellAction } from './cell-action'

interface GetColumnsProps {
  onAddSub: (job: Job) => void
  onEdit: (job: Job) => void
  onDelete: (id: string) => void
}

export const getJobColumns = ({
  onAddSub,
  onEdit,
  onDelete,
}: GetColumnsProps): ColumnDef<Job>[] => [
  {
    header: 'RISK ASSESSMENT',
    accessorKey: 'name',
    cell: ({ row }) => {
      const job = row.original
      return (
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'text-sm transition-all',
              job.level === 1 ? 'font-bold uppercase tracking-wider text-primary' : 'font-medium',
            )}
          >
            {job.name}
          </span>
        </div>
      )
    },
    size: 500,
  },
  {
    header: () => <div className="text-center w-full flex justify-center ml-6">LEVEL RESIKO</div>,
    accessorKey: 'riskLevel',
    cell: ({ row }) => {
      const job = row.original
      return (
        <div className="flex justify-center w-full">
          <span className="text-sm text-text-secondary">{job.riskLevel || '-'}</span>
        </div>
      )
    },
    size: 200,
  },
  {
    header: () => <div className="text-center w-full flex justify-center">AKSI</div>,
    id: 'actions',
    cell: ({ row }) => (
      <JobCellAction job={row.original} onAddSub={onAddSub} onEdit={onEdit} onDelete={onDelete} />
    ),
    size: 220,
  },
]
