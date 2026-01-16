'use client'

import React from 'react'

import Link from 'next/link'

import { CheckCircle, Eye, FileText, History } from 'lucide-react'

import { Button } from '@/components/atoms/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/atoms/tooltip'
import { FinishedJobs } from '@/types/finished-jobs'

interface CellActionProps {
  data: FinishedJobs
}

const CHECKLIST_ITEMS = [
  { label: 'HSE PLAN', href: '/hse-plan' },
  { label: 'KPI K3L', href: '/kpi-k3l' },
  { label: 'WIP', href: '/wip' },
  { label: 'FINAL EVALUATION', href: '/final-evaluation' },
]

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-1 w-full items-center">
      <Button
        variant="outline"
        className="w-full justify-center text-text-secondary h-9 border-text-secondary/50"
      >
        <Eye className="mr-2 h-4 w-4" />
        Lihat Ringkasan Akhir
      </Button>

      <div className="w-full flex items-center bg-bg-secondary/30 rounded-lg justify-between">
        <div className="flex items-center w-full gap-1">
          <div className="w-full p-0.5 flex justify-center items-center rounded-md border border-text-secondary/50">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary">
              <FileText className="h-4 w-4" />
            </Button>
          </div>{' '}
          <div className="w-full p-0.5 flex justify-center items-center rounded-md border border-text-secondary/50">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary">
              <History className="h-4 w-4" />
            </Button>
          </div>
          <div className="w-full p-1 flex justify-between items-center rounded-md border border-text-secondary/50 gap-0.5">
            {CHECKLIST_ITEMS.map((item, i) => (
              <Tooltip key={i} delayDuration={0}>
                <TooltipTrigger asChild>
                  <Link href={item.href} className="cursor-pointer transition-transform">
                    <div
                      key={i}
                      className="h-7 w-7 flex items-center justify-center border-risk-low-border text-risk-low bg-risk-low-bg hover:bg-risk-low-bg/90 rounded-md"
                    >
                      <CheckCircle className="h-4 w-4 text-state-success-main fill-state-success-light/20" />
                    </div>
                  </Link>
                </TooltipTrigger>
                <TooltipContent
                  side="top"
                  className="bg-text-primary text-text-white text-[10px] font-medium tracking-wider px-2 py-1"
                >
                  {item.label}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
