'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Input, Textarea, Typography } from '@/components/atoms'
import { Combobox, ConfirmationModal, InfoBanner } from '@/components/molecules'
import { sanitizeHTML } from '@/lib'

const kpiSchema = z.object({
  criteria: z.string().min(1, 'Kriteria wajib diisi'),
  indicator: z.string().min(1, 'Indikator wajib diisi'),
  sequence: z.number().min(1, 'Urutan wajib diisi'),
  max_score: z.number().nullable().optional(),
  piece: z.string().nullable().optional(),
  polarity: z.number().nullable().optional(),
  parent_id: z.string(),
  spln_type: z.string().min(1, 'SPLN wajib diisi'),
  notes: z.string().nullable().optional(),
})

export type KpiFormData = z.infer<typeof kpiSchema>
interface KpiFormProps {
  initialData?: KpiFormData | null
  onSave: (data: KpiFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

const PARENTS_OPTIONS = ['Lagging Indicator', 'Leading Indicator']
const SPLN_OPTIONS = ['SPLN 2021', 'SPLN 2025']

export function KpiForm({ initialData, onSave, onCancel, isDetail = false }: KpiFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<KpiFormData>({
    resolver: zodResolver(kpiSchema),
    defaultValues: {
      criteria: '',
      indicator: '',
      sequence: 0,
      max_score: 0 || null,
      piece: '',
      polarity: 0,
      parent_id: '',
      spln_type: '',
      notes: '',
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('indicator', initialData.indicator)
      setValue('criteria', initialData.criteria)
      setValue('max_score', initialData.max_score)
      setValue('sequence', initialData.sequence)
      setValue('parent_id', initialData.parent_id)
      setValue('polarity', initialData.polarity)
      setValue('piece', initialData.piece)
      setValue('spln_type', initialData.spln_type)
    }
  }, [initialData, setValue])

  const values = watch()

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<KpiFormData | null>(null)

  const onSubmit = (data: KpiFormData) => {
    const sanitizedData = {
      ...data,
      kriteria: sanitizeHTML(data.criteria),
      indikator: sanitizeHTML(data.indicator),
      satuan: data.piece ? sanitizeHTML(data.piece) : null,
      notes: data.notes ? sanitizeHTML(data.notes) : null,
    }
    setPendingData(sanitizedData)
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
        Data KPI ini akan digunakan sebagai acuan standar dalam penilaian kinerja vendor. Pastikan
        indikator, satuan, dan bobot penilaian sudah sesuai dengan regulasi perusahaan yang berlaku.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail ? 'Detail KPI' : initialData ? 'Ubah KPI' : 'Tambah KPI'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi KPI yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan KPI baru.'}
          </Typography>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-6">
              <div className="grid grid-cols-2 gap-6">
                <Combobox
                  label="SPLN"
                  placeholder="Pilih SPLN"
                  options={SPLN_OPTIONS}
                  value={values.spln_type}
                  onChange={(val) => setValue('spln_type', val, { shouldValidate: true })}
                  disabled={isDetail}
                />

                <Combobox
                  label="Parent"
                  placeholder="Pilih Parent"
                  options={PARENTS_OPTIONS}
                  value={values.parent_id}
                  onChange={(val) => setValue('parent_id', val, { shouldValidate: true })}
                  disabled={isDetail}
                />

                <Input
                  label="Kriteria"
                  placeholder="Masukkan Kriteria"
                  labelRequired
                  disabled={isDetail}
                  error={errors.criteria?.message}
                  {...register('criteria')}
                />

                <Input
                  label="Indikator"
                  placeholder="Masukkan Indikator"
                  labelRequired
                  disabled={isDetail}
                  error={errors.indicator?.message}
                  {...register('indicator')}
                />

                <Input
                  type="number"
                  label="Urutan"
                  placeholder="Masukkan Urutan"
                  labelRequired
                  disabled={isDetail}
                  error={errors.sequence?.message}
                  {...register('sequence')}
                />

                <Input
                  type="number"
                  label="Skor Maksimal"
                  placeholder="Masukkan skor maksimal"
                  disabled={isDetail}
                  error={errors.max_score?.message}
                  {...register('max_score')}
                />

                <Input
                  label="Satuan"
                  placeholder="Masukkan Satuan"
                  disabled={isDetail}
                  error={errors.piece?.message}
                  {...register('piece')}
                />

                <Input
                  type="number"
                  label="Polaritas Perhitungan"
                  placeholder="Masukkan Polaritas Perhitungan"
                  disabled={isDetail}
                  error={errors.polarity?.message}
                  {...register('polarity')}
                />
              </div>

              <Textarea
                label="Notes"
                placeholder="Masukkan kode unit"
                cols={10}
                className="col-span-2"
                disabled={isDetail}
                error={errors.notes?.message}
                {...register('notes')}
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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data KPI ini?'
            : 'Apakah Anda yakin ingin menyimpan data KPI baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
