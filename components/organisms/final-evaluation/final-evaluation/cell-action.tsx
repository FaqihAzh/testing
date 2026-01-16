'use client'

import { Edit, Eye, FileCheck, MoreHorizontal } from 'lucide-react'

import { Button } from '@/components/atoms/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/molecules/dropdown'
import { FinalEvaluation } from '@/types/final-evaluation'

interface CellActionProps {
  data: FinalEvaluation
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const isFinalEvaluation = data.status === 'PERLU_FINAL_EVALUATION'
  const isFinished = data.status === 'FINAL_EVALUATION_SELESAI'
  const isValidation = data.status === 'MENUNGGU_VALIDASI_AKHIR'

  return (
    <div className="flex items-center gap-2 w-full">
      {isFinalEvaluation && (
        <Button variant="ghost" size="sm" className="bg-action-primary! text-white!">
          <Edit className="mr-2 h-4 w-4" />
          Kerjakan Final Evaluation
        </Button>
      )}

      {isValidation && (
        <Button variant="outline" size="sm" className="w-full!">
          <Eye className="mr-2 h-4 w-4" />
          Lihat Detail
        </Button>
      )}

      {isFinished && (
        <Button variant="secondary" size="sm" className="w-full!">
          <FileCheck className="mr-2 h-4 w-4" />
          Lihat Hasil Final
        </Button>
      )}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="sm">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Eye className="mr-2 h-4 w-4" /> View Details
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
