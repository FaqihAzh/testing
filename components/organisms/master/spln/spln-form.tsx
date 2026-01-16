'use client'

import { useEffect, useState } from 'react'
import { Controller, Resolver, useForm, useWatch } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Input, Label, Typography } from '@/components/atoms'
import {
  ConfirmationModal,
  DatePicker,
  FileUploader,
  InfoBanner,
  TextEditor,
} from '@/components/molecules'
import { Spln } from '@/types/master/spln'

const splnSchema = z.object({
  name: z.string().min(1, 'Nama wajib diisi'),
  description: z.string().min(1, 'Keterangan wajib diisi'),
  start_date: z.string().min(1, 'Periode awal wajib diisi'),
  end_date: z.string().min(1, 'Periode akhir wajib diisi'),
  attachment: z.any().refine((files) => {
    if (!files || files.length === 0) return true
    return files[0]?.size <= 2 * 1024 * 1024
  }, 'Ukuran file maksimal 2MB'),
})

export type SplnFormData = z.infer<typeof splnSchema>

interface SplnFormProps {
  initialData?: Spln | null
  onSave: (data: SplnFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

export function SplnForm({ initialData, onSave, onCancel, isDetail = false }: SplnFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SplnFormData>({
    resolver: zodResolver(splnSchema) as Resolver<SplnFormData>,
    defaultValues: {
      name: '',
      description: '',
      start_date: '',
      end_date: '',
    },
  })

  const startDate = useWatch({ control, name: 'start_date' })
  const endDate = useWatch({ control, name: 'end_date' })

  useEffect(() => {
    if (initialData) {
      setValue('name', initialData.name)
      setValue('description', initialData.description)
      setValue('start_date', initialData.start_date)
      setValue('end_date', initialData.end_date)
    }
  }, [initialData, setValue])

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<SplnFormData | null>(null)

  const onSubmit = (data: SplnFormData) => {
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
    <div className="space-y-6 p-4 md:p-3">
      <InfoBanner>
        Data SPLN ini akan digunakan sebagai referensi standar peraturan yang berlaku. Pastikan
        periode masa berlaku diisi dengan benar.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail ? 'Detail SPLN' : initialData ? 'Ubah Data SPLN' : 'Tambah Data SPLN'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi data SPLN yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan data SPLN baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2 space-y-6 gap-6">
                <Input
                  label="Nama"
                  placeholder="Masukkan nama SPLN"
                  labelRequired
                  disabled={isDetail}
                  error={errors.name?.message}
                  {...register('name')}
                />

                <div className="space-y-2">
                  <Label className="mb-2!" htmlFor="description" required>
                    Deskripsi
                  </Label>
                  <div className="mt-1">
                    <Controller
                      name="description"
                      control={control}
                      render={({ field: { onChange, value } }) => (
                        <TextEditor
                          value={value}
                          onChange={onChange}
                          disabled={isDetail}
                          placeholder="Masukkan Keterangan..."
                        />
                      )}
                    />
                  </div>
                </div>
              </div>

              <DatePicker
                label="Periode Awal"
                required
                disabled={isDetail}
                error={errors.start_date?.message}
                date={startDate ? new Date(startDate) : undefined}
                setDate={(date) => {
                  setValue('start_date', date ? date.toISOString() : '')
                }}
                maxDate={new Date(endDate)}
              />

              <DatePicker
                label="Periode Akhir"
                required
                disabled={isDetail}
                error={errors.end_date?.message}
                date={endDate ? new Date(endDate) : undefined}
                setDate={(date) => {
                  setValue('end_date', date ? date.toISOString() : '')
                }}
                minDate={new Date(startDate)}
              />

              <div className="md:col-span-2">
                <Controller
                  name="attachment"
                  control={control}
                  render={({ field: { onChange } }) => (
                    <FileUploader
                      label="Lampiran"
                      labelRequired
                      disabled={isDetail}
                      error={errors.attachment?.message as string}
                      onChange={onChange}
                      accept=".pdf"
                      helperText="Format file: .pdf. Maksimal 2MB"
                      maxSize={2}
                    />
                  )}
                />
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
                <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data SPLN ini?'
            : 'Apakah Anda yakin ingin menyimpan data SPLN baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
