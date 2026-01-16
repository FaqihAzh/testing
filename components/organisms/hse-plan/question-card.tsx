'use client'

import React from 'react'

import { UploadCloud } from 'lucide-react'

import { Button, Typography } from '@/components/atoms'
import { FileUploader, UploadedFile } from '@/components/molecules'
import { cn } from '@/lib/utils'

export interface QuestionCardProps {
  id: string
  text: string
  value: number
  files: UploadedFile[]
  onChangeValue: (val: number) => void
  onFilesChange: (files: UploadedFile[]) => void
  options?: number[]
  className?: string
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  id,
  text,
  value,
  files,
  onChangeValue,
  onFilesChange,
  options = [0, 1, 2],
  className,
}) => {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 py-6 border-b border-border-primary last:border-0',
        className,
      )}
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex gap-4 max-w-3xl">
          <span className="text-sm font-medium text-primary flex-shrink-0 pt-1">{id}</span>
          <Typography variant="p" className="text-sm text-text-primary leading-relaxed">
            {text}
          </Typography>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end md:justify-start w-full md:w-auto">
          {options.map((option) => (
            <Button
              key={option}
              type="button"
              variant={value === option ? 'default' : 'outline'}
              size="sm"
              className={cn(
                'min-w-[2.5rem] h-10 px-3 font-medium transition-all shadow-sm',
                value === option
                  ? 'bg-primary text-white border-primary ring-2 ring-primary/20'
                  : 'bg-white text-text-secondary border-border-primary hover:bg-bg-secondary hover:text-text-primary hover:border-border-secondary',
                'flex-1 md:flex-none',
              )}
              onClick={() => onChangeValue(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      </div>

      {value > 0 && (
        <div className="pl-0 md:pl-10 mt-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="bg-info-bg/50 rounded-lg p-4 border border-info-bg border-dashed">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-full bg-info-bg flex items-center justify-center">
                <UploadCloud className="w-4 h-4 text-info" />
              </div>
              <div>
                <Typography variant="p" className="text-xs font-semibold text-text-primary">
                  Lampiran Dokumen <span className="text-text-muted font-normal ml-1">PDF</span>
                </Typography>
              </div>
            </div>
            <FileUploader
              value={files}
              onChange={onFilesChange}
              multiple={true}
              maxFiles={5}
              maxSize={10}
              accept=".pdf"
              mode="dropzone"
              wrapperClassName="w-full bg-bg-primary"
              className="border-dashed border-2 border-primary/20 hover:border-primary/50 transition-colors"
            />
            <div className="mt-2 text-center">
              <Typography variant="p" className="text-[10px] text-text-muted">
                Klik untuk upload dokumen. Format PDF, Maksimal 10MB
              </Typography>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
