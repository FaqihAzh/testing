'use client'

import React, { useMemo, useState } from 'react'

import { Download, Save, Send } from 'lucide-react'

import { Badge, Button, Typography } from '@/components/atoms'
import { InfoBanner, UploadedFile } from '@/components/molecules'
import { SectionAccordion } from '@/components/organisms'

import { HSE_PLAN_SECTIONS } from './data'

export function HsePlanTemplate() {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [files, setFiles] = useState<Record<string, UploadedFile[]>>({})

  const allQuestions = useMemo(() => HSE_PLAN_SECTIONS.flatMap((s) => s.questions), [])

  const calculateStats = () => {
    let currentScore = 0
    let completedCount = 0
    let totalMaxScore = 0

    allQuestions.forEach((q) => {
      const val = answers[q.id]
      const qFiles = files[q.id]

      const questionMaxScore = q.options && q.options.length > 0 ? Math.max(...q.options) : 2

      totalMaxScore += questionMaxScore

      const hasFiles = qFiles && qFiles.length > 0
      const isValid = val === 0 || (val > 0 && hasFiles)

      if (val !== undefined && isValid) {
        completedCount++
        if (val > 0 && !hasFiles) {
          currentScore += 0
        } else {
          currentScore += val
        }
      }
    })

    const progressPercent = Math.round((completedCount / allQuestions.length) * 100) || 0

    return {
      progressPercent,
      currentScore,
      totalMaxScore,
      completedCount,
    }
  }

  const { progressPercent, currentScore, totalMaxScore, completedCount } = calculateStats()

  const handleUpdateAnswer = (qId: string, val: number) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: val,
    }))
  }

  const handleUpdateFiles = (qId: string, newFiles: UploadedFile[]) => {
    setFiles((prev) => ({
      ...prev,
      [qId]: newFiles,
    }))
  }

  return (
    <div className="min-h-screen bg-bg-secondary">
      <div className="w-full space-y-4">
        <div className="flex flex-col bg-bg-primary p-5 md:p-6 gap-4 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-4">
            <div className="space-y-2">
              <Typography variant="h2" className="font-bold">
                Input Prakualifikasi
              </Typography>
              <Badge variant="warning">
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-warning" /> Progress Self
                Assessment
              </Badge>
            </div>
            <Button variant="default" className="bg-primary hover:bg-primary-dark text-white">
              <Download className="w-4 h-4 mr-2" />
              Download Prasyarat Prakualifikasi
            </Button>
          </div>
        </div>

        <div className="px-5 md:px-6 md:pt-2 space-y-4">
          <div className="w-full space-y-6">
            <div className="bg-bg-primary rounded-xl p-6 border border-border-primary shadow-sm">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-semibold text-text-primary">Progress Pengisian</span>
                <span className="text-sm font-bold text-primary">{progressPercent}%</span>
              </div>
              <div className="h-2 w-full bg-bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <Typography variant="p" className="text-xs text-text-secondary mt-2">
                {completedCount} dari {allQuestions.length} pertanyaan telah dijawab
              </Typography>
            </div>

            <InfoBanner
              title="Petunjuk Pengisian"
              variant="default"
              className="bg-warning-bg border-warning/20 text-warning"
            >
              <div className="space-y-4">
                <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-text-secondary">
                  <li>
                    Jika memilih <strong>0</strong>, tidak perlu melampirkan dokumen.
                  </li>
                  <li>
                    Jika memilih <strong>1</strong>, lampirkan dokumen (PDF) sesuai dengan
                    keterangan yang tercantum di bawah no.1
                  </li>
                  <li>
                    Jika memilih <strong>2</strong>, lampirkan dokumen (PDF) sesuai dengan
                    keterangan yang tercantum di bawah no.2
                  </li>
                </ul>

                <div className="py-2 px-4 bg-white/50 rounded border border-warning/30 flex items-start gap-3 ">
                  <div className="text-xs text-text-secondary">
                    <Typography variant="p" className="font-semibold text-warning">
                      Catatan Penting:
                    </Typography>
                    <Typography variant="p">
                      *) Menjadi kriteria mandatory untuk penerbitan sertifikat CSMS
                    </Typography>
                    <Typography variant="p">
                      **) Menjadi kriteria mandatory untuk penerbitan sertifikat CSMS level risiko
                      sangat tinggi & ekstrem
                    </Typography>
                  </div>
                </div>
              </div>
            </InfoBanner>

            <div className="space-y-4">
              {HSE_PLAN_SECTIONS.map((section, idx) => (
                <SectionAccordion
                  key={section.id}
                  section={section}
                  answers={answers}
                  files={files}
                  onUpdateAnswer={handleUpdateAnswer}
                  onUpdateFiles={handleUpdateFiles}
                  isOpen={idx === 0}
                />
              ))}
            </div>

            <div className="sticky bottom-3 z-10 flex items-center justify-between bg-bg-primary p-4 rounded-xl border border-border-primary shadow-sm">
              <div className="hidden md:block">
                <Typography variant="p" className="text-xs text-text-secondary">
                  Total Skor Estimasi:{' '}
                  <span className="font-bold text-text-primary">
                    {currentScore}/{totalMaxScore}
                  </span>
                </Typography>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <Button
                  variant="outline"
                  className="flex-1 md:flex-none border-border-primary text-text-secondary"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Draft
                </Button>
                <Button
                  variant="default"
                  className="flex-1 md:flex-none bg-primary hover:bg-primary-dark text-white"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Final
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
