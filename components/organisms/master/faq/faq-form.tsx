'use client'

import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Checkbox, Input, Label, Typography } from '@/components/atoms'
import { ConfirmationModal, InfoBanner } from '@/components/molecules'
import { TextEditor } from '@/components/molecules'

const faqSchema = z.object({
  sequence: z.number().min(1, 'Urutan wajib diisi'),
  question: z.string().min(1, 'Pertanyaan wajib diisi'),
  answer: z.string().min(1, 'Jawaban wajib diisi'),
  is_show: z.boolean(),
})

interface FaqFormProps {
  initialData?: Faq | null
  onSave: (data: FaqFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

export function FaqForm({ initialData, onSave, onCancel, isDetail = false }: FaqFormProps) {
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    register,
    formState: { errors, isSubmitting },
  } = useForm<FaqFormData>({
    resolver: zodResolver(faqSchema),
    defaultValues: {
      sequence: 1,
      question: '',
      answer: '',
      is_show: true,
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('sequence', Number(initialData.sequence))
      setValue('question', initialData.question)
      setValue('answer', initialData.answer)
      setValue('is_show', initialData.is_show)
    }
  }, [initialData, setValue])

  const values = watch()

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<FaqFormData | null>(null)

  const onSubmit = (data: FaqFormData) => {
    setPendingData(data)
    setShowSaveModal(true)
  }

  const handleConfirmSave = () => {
    if (pendingData) {
      onSave(pendingData)
      setShowSaveModal(false)
    }
  }

  return (
    <div className="space-y-6 my-3 md:my-6 mx-4 md:mx-8">
      <InfoBanner>
        FAQ ini digunakan untuk membantu pengguna memahami sistem dengan lebih baik. Pastikan
        pertanyaan dan jawaban sudah jelas dan mudah dipahami.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail ? 'Detail FAQ' : initialData ? 'Ubah FAQ' : 'Tambah FAQ'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi FAQ yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan FAQ baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Urulan <span className="text-error">*</span>
                </Label>
                <Input
                  type="number"
                  {...register('sequence', { valueAsNumber: true })}
                  disabled={isDetail}
                  className="w-full px-3 py-2 border border-border-primary rounded-lg"
                  labelRequired
                />
                {errors.sequence && <p className="text-sm text-error">{errors.sequence.message}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Pertanyaan <span className="text-error">*</span>
                </Label>
                <Controller
                  name="question"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan pertanyaan disini..."
                    />
                  )}
                />
                {errors.question && <p className="text-sm text-error">{errors.question.message}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Jawaban <span className="text-error">*</span>
                </Label>
                <Controller
                  name="answer"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan jawaban disini..."
                    />
                  )}
                />
                {errors.answer && <p className="text-sm text-error">{errors.answer.message}</p>}
              </div>

              <Checkbox
                label="Centang Jika FAQ Ditampilkan"
                className="font-normal"
                checked={values.is_show}
                onChange={(checked) => setValue('is_show', checked, { shouldValidate: true })}
                disabled={isDetail}
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-border-primary">
              <Button
                type="button"
                variant="secondary"
                onClick={() => (isDetail ? onCancel() : setShowCancelModal(true))}
                disabled={isSubmitting}
              >
                {isDetail ? 'Kembali' : 'Batal'}
              </Button>
              {!isDetail && (
                <Button type="submit" disabled={isSubmitting} className="min-w-30">
                  Simpan Data
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>

      <ConfirmationModal
        open={showCancelModal}
        onOpenChange={setShowCancelModal}
        title="Batalkan Perubahan?"
        description="Apakah Anda yakin ingin membatalkan perubahan? Data yang belum disimpan akan hilang."
        variant="warning"
        confirmText="Ya, Batalkan"
        cancelText="Kembali"
        onConfirm={onCancel}
      />

      <ConfirmationModal
        open={showSaveModal}
        onOpenChange={setShowSaveModal}
        title={initialData ? 'Simpan Perubahan?' : 'Simpan Data Baru?'}
        description={
          initialData
            ? 'Apakah Anda yakin ingin menyimpan perubahan data FAQ ini?'
            : 'Apakah Anda yakin ingin menyimpan data FAQ baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
