'use client'

import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Checkbox, Typography } from '@/components/atoms'
import { Combobox, ConfirmationModal, InfoBanner } from '@/components/molecules'
import { TextEditor } from '@/components/molecules'

const emailSchema = z.object({
  type: z.string().min(1, 'Jenis email wajib diisi'),
  body: z.string().min(1, 'Isi konten email wajib diisi'),
  is_active: z.boolean(),
})

export type EmailFormData = z.infer<typeof emailSchema>
interface EmailFormProps {
  initialData?: Email | null
  onSave: (data: EmailFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

const TYPES_OPTIONS = ['REGISTRASI', 'HSE PEMASOK', 'HSE DIREKSI', 'SWA']

export function EmailForm({ initialData, onSave, onCancel, isDetail = false }: EmailFormProps) {
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      type: '',
      body: '',
      is_active: true,
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('type', initialData.type)
      setValue('body', initialData.body)
      setValue('is_active', initialData.is_active)
    }
  }, [initialData, setValue])

  const values = watch()

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<EmailFormData | null>(null)

  const onSubmit = (data: EmailFormData) => {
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
        Template Email ini digunakan untuk standarisasi notifikasi otomatis yang dikirimkan sistem
        kepada pengguna. Pastikan subjek dan format variabel dinamis dan sudah terkonfigurasi dengan
        benar.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail
              ? 'Detail Email'
              : initialData
                ? 'Ubah Template Email'
                : 'Tambah Template Email'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi Template Email yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan Template Email baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-6">
              <Combobox
                label="Jenis Email "
                placeholder="Pilih Jenis Email"
                options={TYPES_OPTIONS}
                value={values.type}
                onChange={(val) => setValue('type', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.type?.message as string}
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">
                  Isi Email <span className="text-error">*</span>
                </label>
                <Controller
                  name="body"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <TextEditor
                      value={value}
                      onChange={onChange}
                      disabled={isDetail}
                      placeholder="Tuliskan isi email disini..."
                    />
                  )}
                />
              </div>

              <Checkbox
                label="Centang Jika Email Aktif"
                className="font-normal"
                checked={values.is_active}
                disabled={isDetail}
                onChange={(checked) => setValue('is_active', checked, { shouldValidate: true })}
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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data Email ini?'
            : 'Apakah Anda yakin ingin menyimpan data Email baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
