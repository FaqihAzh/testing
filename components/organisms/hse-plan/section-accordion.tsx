'use client'

import React, { useState } from 'react'

import { CheckCircle2, ChevronDown } from 'lucide-react'

import {
  Badge,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Typography,
} from '@/components/atoms'
import { UploadedFile } from '@/components/molecules'
import { cn } from '@/lib/utils'

import { QuestionCard } from './question-card'

export interface Question {
  id: string
  text: string
  options?: number[]
}

export interface Section {
  id: string
  title: string
  subtitle: string
  questions: Question[]
}

interface SectionAccordionProps {
  section: Section
  answers: Record<string, number>
  files: Record<string, UploadedFile[]>
  onUpdateAnswer: (questionId: string, val: number) => void
  onUpdateFiles: (questionId: string, files: UploadedFile[]) => void
  isOpen?: boolean
  className?: string
}

export const SectionAccordion: React.FC<SectionAccordionProps> = ({
  section,
  answers,
  files,
  onUpdateAnswer,
  onUpdateFiles,
  isOpen: defaultIsOpen = false,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(defaultIsOpen)

  const totalQuestions = section.questions.length
  const answeredCount = section.questions.filter((q) => {
    const val = answers[q.id]
    if (val === undefined) return false
    if (val === 0) return true
    if (val > 0) {
      const qFiles = files[q.id]
      return qFiles && qFiles.length > 0
    }
    return false
  }).length

  const isComplete = answeredCount === totalQuestions && totalQuestions > 0

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className={cn(
        'bg-bg-primary rounded-xl border transition-all duration-200',
        isOpen ? 'border-primary/20' : 'border-border-secondary',
        className,
      )}
    >
      <CollapsibleTrigger asChild>
        <div className="flex flex-col md:flex-row gap-4 md:gap-2 items-center justify-between p-5 cursor-pointer hover:bg-bg-secondary transition-colors rounded-xl">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-start gap-1">
              <Typography
                variant="h3"
                className={cn(
                  'text-md font-semibold',
                  isOpen ? 'text-primary' : 'text-text-primary',
                )}
              >
                {section.title}
              </Typography>
              <Typography
                variant="p"
                className="text-xs md:text-sm text-text-secondary font-normal"
              >
                {section.subtitle}
              </Typography>
            </div>
            {isComplete && (
              <Badge variant="success" className="gap-1.5 pl-2 pr-3">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Lengkap
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-text-secondary font-medium">
              {answeredCount}/{totalQuestions} Pertanyaan
            </span>
            <ChevronDown
              className={cn(
                'w-5 h-5 text-text-tertiary transition-transform duration-200',
                isOpen && 'rotate-180',
              )}
            />
          </div>
        </div>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div className="px-5 pb-6 pt-0">
          <div className="border-t border-border-primary">
            {section.questions.map((q) => (
              <QuestionCard
                key={q.id}
                id={q.id}
                text={q.text}
                value={answers[q.id]}
                files={files[q.id] || []}
                onChangeValue={(val) => onUpdateAnswer(q.id, val)}
                onFilesChange={(newFiles) => onUpdateFiles(q.id, newFiles)}
                options={q.options}
              />
            ))}
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
