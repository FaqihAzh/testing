'use client'

import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Label, Typography } from '@/components/atoms'
import { Combobox, ConfirmationModal, InfoBanner } from '@/components/molecules'
import { TextEditor } from '@/components/molecules'
import { SoalFormData } from '@/types/master/soal'

const soalSchema = z.object({
  number: z.number().min(1, 'Nomor soal wajib diisi'),
  question: z.string().min(1, 'Soal wajib diisi'),
  module: z.string().min(1, 'Jenis soal wajib diisi'),
  description_1: z.string().min(1, 'Deskripsi 1 wajib diisi'),
  description_2: z.string().min(1, 'Deskripsi 2 wajib diisi'),
  description_3: z.string().min(1, 'Deskripsi 3 wajib diisi'),
  spln_type: z.string().min(1, 'Tipe SPLN wajib diisi'),
})

type SoalFormValues = z.infer<typeof soalSchema>

interface SoalFormProps {
  initialData?: Soal | null
  onSave: (data: SoalFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

const QUESTION_TYPE_OPTIONS = ['PRAKUALIFIKASI', 'SWA WIP', 'WIP']
const SPLN_TYPE_OPTIONS = ['SPLN 2021', 'SPLN 2025']

export function SoalForm({ initialData, onSave, onCancel, isDetail = false }: SoalFormProps) {
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    register,
    formState: { errors, isSubmitting },
  } = useForm<SoalFormValues>({
    resolver: zodResolver(soalSchema),
    defaultValues: {
      number: 1,
      question: '',
      module: '',
      description_1: '',
      description_2: '',
      description_3: '',
      spln_type: '',
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('number', initialData.number)
      setValue('question', initialData.question)
      setValue('module', initialData.module)
      setValue('description_1', initialData.description_1 ?? '')
      setValue('description_2', initialData.description_2 ?? '')
      setValue('description_3', initialData.description_3 ?? '')
      setValue('spln_type', initialData.spln_type)
    }
  }, [initialData, setValue])

  const values = watch()

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<SoalFormData | null>(null)

  const onSubmit = (data: SoalFormValues) => {
    setPendingData(data as unknown as SoalFormData)
    setShowSaveModal(true)
  }

  const handleConfirmSave = () => {
    if (pendingData) {
      onSave(pendingData)
      setShowSaveModal(false)
    }
  }

  return (
    <div className="space-y-6 p-4 md:p-3">
      <InfoBanner>
        Form soal ini digunakan untuk mengelola pertanyaan prakualifikasi dan penilaian. Pastikan
        semua field terisi dengan benar dan lengkap.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail ? 'Detail Soal' : initialData ? 'Ubah Soal' : 'Tambah Soal'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi soal yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan soal baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Nomor Soal <span className="text-error">*</span>
                </label>
                <input
                  type="number"
                  {...register('number', { valueAsNumber: true })}
                  disabled={isDetail}
                  className="w-full px-3 py-2 border border-border-primary rounded-lg"
                />
                {errors.number && <p className="text-sm text-error">{errors.number.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Combobox
                  label="Jenis Soal"
                  placeholder="Pilih Jenis Soal"
                  options={QUESTION_TYPE_OPTIONS}
                  value={values.module}
                  onChange={(val) => setValue('module', val, { shouldValidate: true })}
                  disabled={isDetail}
                  required
                />

                <Combobox
                  label="Tipe SPLN"
                  placeholder="Pilih Tipe SPLN"
                  options={SPLN_TYPE_OPTIONS}
                  value={values.spln_type}
                  onChange={(val) => setValue('spln_type', val, { shouldValidate: true })}
                  disabled={isDetail}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Soal <span className="text-error">*</span>
                </Label>
                <Controller
                  name="question"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan soal disini..."
                    />
                  )}
                />
                {errors.question && <p className="text-sm text-error">{errors.question.message}</p>}
              </div>

              <div className="space-y-4">
                <Label className="text-sm font-medium text-text-primary mb-2">
                  Deskripsi 1 <span className="text-error">*</span>
                </Label>
                <Controller
                  name="description_1"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan deskripsi 1 disini..."
                    />
                  )}
                />
                {errors.description_1 && (
                  <p className="text-sm text-error">{errors.description_1.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Deskripsi 2 <span className="text-error">*</span>
                </Label>
                <Controller
                  name="description_2"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan deskripsi 2 disini..."
                    />
                  )}
                />
                {errors.description_2 && (
                  <p className="text-sm text-error">{errors.description_2.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Deskripsi 3 <span className="text-error">*</span>
                </Label>
                <Controller
                  name="description_3"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan deskripsi 3 disini..."
                    />
                  )}
                />
                {errors.description_3 && (
                  <p className="text-sm text-error">{errors.description_3.message}</p>
                )}
              </div>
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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data Soal ini?'
            : 'Apakah Anda yakin ingin menyimpan data Soal baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
