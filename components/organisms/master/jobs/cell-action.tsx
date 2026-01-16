'use client'

import { Edit, Plus, Trash2 } from 'lucide-react'

import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/atoms'
import { Job } from '@/types/master/jobs'

interface JobCellActionProps {
  job: Job
  onAddSub: (job: Job) => void
  onEdit: (job: Job) => void
  onDelete: (id: string) => void
}

export function JobCellAction({ job, onAddSub, onEdit, onDelete }: JobCellActionProps) {
  const canAdd = job.level >= 1 && job.level <= 3 && job.sub !== 3

  return (
    <div className="flex items-center justify-center gap-1.5 w-full">
      <TooltipProvider>
        {canAdd && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="default"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  onAddSub(job)
                }}
                className="size-8 rounded-md"
              >
                <Plus className="size-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Tambah Sub Pekerjaan</TooltipContent>
          </Tooltip>
        )}
        {job.level !== 1 && (
          <>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="warning"
                  size="icon"
                  className="size-8 text-white transition-all"
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit(job)
                  }}
                >
                  <Edit className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Edit Pekerjaan</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="destructive"
                  size="icon"
                  className="size-8 text-white transition-all"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(job.id)
                  }}
                >
                  <Trash2 className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Hapus Pekerjaan</TooltipContent>
            </Tooltip>
          </>
        )}
      </TooltipProvider>
    </div>
  )
}
