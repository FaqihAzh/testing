'use client'

import { useEffect, useState } from 'react'
import { Resolver, useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Input, Typography } from '@/components/atoms'
import { Combobox, ConfirmationModal, InfoBanner } from '@/components/molecules'
import { Unit } from '@/types/master/unit'

const unitSchema = z.object({
  code: z.string().min(1, 'Kode unit wajib diisi'),
  name: z.string().min(1, 'Nama unit wajib diisi'),
  level: z.string().min(1, 'Level wajib dipilih'),
  address: z.string().min(1, 'Alamat wajib diisi'),
  phone: z.string().min(1, 'Telp wajib diisi'),
  fax: z.string().optional(),
  email: z.string().email('Format email tidak valid').min(1, 'Email wajib diisi'),
  category: z.string().min(1, 'Kategori wajib diisi'),
  process_category: z.string().min(1, 'Kategori proses wajib diisi'),
  city: z.string().min(1, 'Kota wajib diisi'),
  parent: z.string().min(1, 'Induk wajib diisi'),
  is_active: z.boolean().default(true),
})

export type UnitFormData = z.infer<typeof unitSchema>

interface UnitFormProps {
  initialData?: Unit | null
  onSave: (data: UnitFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

const LEVEL_OPTIONS = ['Kantor Pusat', 'Unit Induk', 'Unit Pelaksana', 'Unit Layanan']

const CITY_OPTIONS = [
  'Kota Tarakan',
  'Kota Palembang',
  'Kota Jambi',
  'Kota Bandar Lampung',
  'Kab. Sabu Raijua',
  'Kab. Tanggamus',
]
const PARENT_OPTIONS = [
  'Unit Pelaksana Pelayanan Pelanggan (UP3) Kalimantan Utara',
  'Unit Pelaksana Pengendalian Pembangkitan (UPDK) Jambi',
  'Unit Pelaksana Pelayanan Pelanggan (UP3) Kupang',
  'Unit Pelaksana Pengendalian Pembangkitan (UPDK) Bandar Lampung',
  'Unit Pelaksana Pengendalian Pembangkitan (UPDK) Keramasan',
]
const PROCESS_CATEGORY_OPTIONS = ['Pembangkitan', 'Distribusi', 'Transmisi', 'Lainnya']

export function UnitForm({ initialData, onSave, onCancel, isDetail = false }: UnitFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<UnitFormData>({
    resolver: zodResolver(unitSchema) as Resolver<UnitFormData>,
    defaultValues: {
      code: '',
      name: '',
      level: '',
      address: '',
      phone: '',
      fax: '',
      email: '',
      category: '',
      process_category: '',
      city: '',
      parent: '',
      is_active: true,
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('code', initialData.code)
      setValue('name', initialData.name)
      setValue('level', initialData.level)
      setValue('address', initialData.address)
      setValue('phone', initialData.phone)
      setValue('fax', initialData.fax || '')
      setValue('email', initialData.email)
      setValue('category', initialData.category)
      setValue('process_category', initialData.process_category)
      setValue('city', initialData.city)
      setValue('parent', initialData.parent)
      setValue('is_active', initialData.is_active)
    }
  }, [initialData, setValue])

  const values = watch()

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<UnitFormData | null>(null)

  const onSubmit = (data: UnitFormData) => {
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
        Data Unit ini akan digunakan untuk menentukan struktur organisasi dan wilayah operasional
        dalam sistem. Pastikan informasi yang dimasukkan sudah sesuai dengan struktur terbaru.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail ? 'Detail Unit' : initialData ? 'Ubah Data Unit' : 'Tambah Data Unit'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {isDetail
              ? 'Perbarui informasi unit yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan unit baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Kode Unit"
                placeholder="Masukkan kode unit"
                labelRequired
                disabled={isDetail}
                error={errors.code?.message}
                {...register('code')}
              />

              <Input
                label="Unit"
                placeholder="Masukkan nama unit"
                labelRequired
                disabled={isDetail}
                error={errors.name?.message}
                {...register('name')}
              />

              <Combobox
                label="Level"
                options={LEVEL_OPTIONS}
                value={values.level}
                onChange={(val: string) => setValue('level', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.level?.message}
              />

              <Combobox
                label="Kota"
                options={CITY_OPTIONS}
                value={values.city}
                onChange={(val: string) => setValue('city', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.city?.message}
              />

              <Combobox
                label="Induk"
                options={PARENT_OPTIONS}
                value={values.parent}
                onChange={(val: string) => setValue('parent', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.parent?.message}
              />

              <Combobox
                label="Kategori Proses"
                options={PROCESS_CATEGORY_OPTIONS}
                value={values.process_category}
                onChange={(val: string) =>
                  setValue('process_category', val, { shouldValidate: true })
                }
                disabled={isDetail}
                required
                error={errors.process_category?.message}
              />

              <Input
                label="Kategori"
                placeholder="Masukkan kategori"
                labelRequired
                disabled={isDetail}
                error={errors.category?.message}
                {...register('category')}
              />

              <Input
                label="Email"
                type="email"
                placeholder="Masukkan email unit"
                labelRequired
                disabled={isDetail}
                error={errors.email?.message}
                {...register('email')}
              />

              <Input
                label="Telp"
                placeholder="Masukkan nomor telepon"
                labelRequired
                disabled={isDetail}
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Input
                label="Faks"
                placeholder="Masukkan nomor faks"
                disabled={isDetail}
                error={errors.fax?.message}
                {...register('fax')}
              />

              <div className="md:col-span-2">
                <Input
                  label="Alamat"
                  placeholder="Masukkan alamat lengkap"
                  labelRequired
                  disabled={isDetail}
                  error={errors.address?.message}
                  {...register('address')}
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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data Unit ini?'
            : 'Apakah Anda yakin ingin menyimpan data Unit baru ini?'
        }
        variant="default"
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        onConfirm={handleConfirmSave}
      />
    </div>
  )
}
