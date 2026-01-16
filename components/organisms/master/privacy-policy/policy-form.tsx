'use client'

import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Input, Typography } from '@/components/atoms'
import { ConfirmationModal, InfoBanner, TextEditor } from '@/components/molecules'
import { sanitizeHTML } from '@/lib'

const privacySchema = z.object({
  title: z.string().min(1, 'Kriteria wajib diisi'),
  description: z.string().min(1, 'Indikator wajib diisi'),
  sequence: z.number().min(1, 'Urutan wajib diisi'),
})

export type PrivacyPolicyFormData = z.infer<typeof privacySchema>

interface PrivacyPolicyFormProps {
  initialData?: PrivacyPolicy | null
  onSave: (data: PrivacyPolicyFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

export function PrivacyPolicyForm({
  initialData,
  onSave,
  onCancel,
  isDetail = false,
}: PrivacyPolicyFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<PrivacyPolicyFormData>({
    resolver: zodResolver(privacySchema),
    defaultValues: {
      title: '',
      description: '',
      sequence: 0,
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('title', initialData.title)
      setValue('description', initialData.description)
      setValue('sequence', Number(initialData.sequence))
    }
  }, [initialData, setValue])

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<PrivacyPolicyFormData | null>(null)

  const onSubmit = (data: PrivacyPolicyFormData) => {
    const sanitizedData = {
      ...data,
      pertanyaan: sanitizeHTML(data.title),
      description: sanitizeHTML(data.description),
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
        Konten Kebijakan Privasi ini akan ditampilkan kepada pengguna sebagai landasan hukum
        pengelolaan data. Pastikan bahasa jelas, transparan, dan telah mematuhi regulasi
        perlindungan data terkini.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail
              ? 'Detail Privacy Policy'
              : initialData
                ? 'Ubah Privacy Policy'
                : 'Tambah Privacy Policy'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi Privacy Policy yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkanPrivacy Policy baru.'}
          </Typography>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-6">
              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Judul"
                    placeholder="Masukkan Judul"
                    labelRequired
                    disabled={isDetail}
                    error={errors.title?.message}
                    {...register('title')}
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
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-primary">
                    Isi Deskripsi <span className="text-error">*</span>
                  </label>
                  <Controller
                    name="description"
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <TextEditor
                        value={value}
                        onChange={onChange}
                        disabled={isDetail}
                        placeholder="Masukkan Deskripsi..."
                      />
                    )}
                  />
                </div>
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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data Privacy Policy ini?'
            : 'Apakah Anda yakin ingin menyimpan data Privacy Policy baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
