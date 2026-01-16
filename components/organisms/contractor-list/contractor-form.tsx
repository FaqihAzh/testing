'use client'

import { useEffect, useState } from 'react'
import { Resolver, useForm, useWatch } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Input, Typography } from '@/components/atoms'
import { Combobox, ConfirmationModal, InfoBanner } from '@/components/molecules'
import { Contractor } from '@/types/contractor'

const contractorSchema = z.object({
  company_name: z.string().min(1, 'Nama perusahaan wajib diisi'),
  email: z.string().email('Format email tidak valid').min(1, 'Email wajib diisi'),
  unit: z.string().min(1, 'Unit wajib dipilih'),
  tdp_no: z.string().min(1, 'No TDP wajib diisi'),
  siujk_no: z.string().min(1, 'No SIUJK wajib diisi'),
  siup_no: z.string().min(1, 'No SIUP wajib diisi'),
  pkp_no: z.string().min(1, 'No PKP wajib diisi'),
  akta_pendirian_no: z.string().min(1, 'No Akta Pendirian wajib diisi'),
  province: z.string().min(1, 'Propinsi wajib dipilih'),
  website: z.string().url('Format URL tidak valid').or(z.literal('')),
  address: z.string().min(1, 'Alamat wajib diisi'),
  process_category: z.string(),
  director_name: z.string().min(1, 'Nama Direktur wajib diisi'),
  phone: z.string().min(1, 'Telepon wajib diisi'),
  postal_code: z.string().min(1, 'Kode POS wajib diisi'),
  mobile_phone: z.string().min(1, 'Mobile Phone wajib diisi'),
  fax: z.string().optional(),
  company_status: z.string(),
  coordinate: z.string().min(1, 'Titik Koordinat wajib diisi'),
  city: z.string().min(1, 'Kota wajib dipilih'),
})

export type ContractorFormData = z.infer<typeof contractorSchema>

interface ContractorFormProps {
  initialData?: Contractor | null
  onSave: (data: ContractorFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

const UNIT_OPTIONS = [
  'Unit Induk Distribusi (UID) Jakarta Raya',
  'Unit Pelaksana Pelayanan Pelanggan (UP3) Menteng',
]
const PROVINCE_OPTIONS = ['DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur']
const CITY_OPTIONS = [
  'Jakarta Pusat',
  'Jakarta Selatan',
  'Jakarta Utara',
  'Jakarta Timur',
  'Jakarta Barat',
]

export function ContractorForm({
  initialData,
  onSave,
  onCancel,
  isDetail = false,
}: ContractorFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContractorFormData>({
    resolver: zodResolver(contractorSchema) as Resolver<ContractorFormData>,
    defaultValues: {
      company_name: '',
      email: '',
      unit: '',
      tdp_no: '',
      siujk_no: '',
      siup_no: '',
      pkp_no: '',
      akta_pendirian_no: '',
      province: '',
      website: '',
      address: '',
      process_category: 'Pembangkitan',
      director_name: '',
      phone: '',
      postal_code: '',
      mobile_phone: '',
      fax: '',
      company_status: 'Kantor Induk',
      coordinate: '',
      city: '',
    },
  })

  useEffect(() => {
    if (initialData) {
      Object.entries(initialData).forEach(([key, value]) => {
        if (key in contractorSchema.shape && value !== undefined) {
          setValue(key as keyof ContractorFormData, value as string)
        }
      })
    }
  }, [initialData, setValue])

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<ContractorFormData | null>(null)

  const values = useWatch({ control })

  const onSubmit = (data: ContractorFormData) => {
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
    <div className="space-y-6">
      <InfoBanner>
        Lengkapi atau perbarui informasi kontraktor di bawah ini. Pastikan semua data yang
        dimasukkan sudah benar dan valid.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {isDetail ? 'Detail Kontraktor' : 'Ubah Data Kontraktor'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {isDetail
              ? 'Melihat informasi detail mengenai kontraktor yang terdaftar.'
              : 'Perbarui informasi kontraktor di bawah untuk memastikan data tetap akurat.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Nama Perusahaan"
                placeholder="Masukkan nama perusahaan"
                labelRequired
                disabled={isDetail}
                error={errors.company_name?.message}
                {...register('company_name')}
              />

              <Input
                label="Email"
                type="email"
                placeholder="Masukkan email"
                labelRequired
                disabled={isDetail}
                error={errors.email?.message}
                {...register('email')}
              />

              <Combobox
                label="Unit"
                options={UNIT_OPTIONS}
                value={(values.unit as string) || ''}
                onChange={(val: string) => setValue('unit', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.unit?.message}
                placeholder="Pilih unit..."
              />

              <Input
                label="No TDP"
                placeholder="Masukkan no TDP"
                labelRequired
                disabled={isDetail}
                error={errors.tdp_no?.message}
                {...register('tdp_no')}
              />

              <Input
                label="No SIUJK"
                placeholder="Masukkan no SIUJK"
                labelRequired
                disabled={isDetail}
                error={errors.siujk_no?.message}
                {...register('siujk_no')}
              />

              <Input
                label="No SIUP"
                placeholder="Masukkan no SIUP"
                labelRequired
                disabled={isDetail}
                error={errors.siup_no?.message}
                {...register('siup_no')}
              />

              <Input
                label="No PKP"
                placeholder="Masukkan no PKP"
                labelRequired
                disabled={isDetail}
                error={errors.pkp_no?.message}
                {...register('pkp_no')}
              />

              <Input
                label="No Akta Pendirian"
                placeholder="Masukkan no akta pendirian"
                labelRequired
                disabled={isDetail}
                error={errors.akta_pendirian_no?.message}
                {...register('akta_pendirian_no')}
              />

              <Combobox
                label="Propinsi"
                options={PROVINCE_OPTIONS}
                value={(values.province as string) || ''}
                onChange={(val: string) => setValue('province', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.province?.message}
                placeholder="Pilih propinsi..."
              />

              <Input
                label="Website"
                placeholder="Masukkan website"
                disabled={isDetail}
                error={errors.website?.message}
                {...register('website')}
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

              <Input label="Kategori Proses" disabled={true} {...register('process_category')} />

              <Input
                label="Nama Direktur"
                placeholder="Masukkan nama direktur"
                labelRequired
                disabled={isDetail}
                error={errors.director_name?.message}
                {...register('director_name')}
              />

              <Input
                label="Telepon"
                placeholder="Masukkan nomor telepon"
                labelRequired
                disabled={isDetail}
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Input
                label="Kode POS"
                placeholder="Masukkan kode POS"
                labelRequired
                disabled={isDetail}
                error={errors.postal_code?.message}
                {...register('postal_code')}
              />

              <Input
                label="Mobile Phone"
                placeholder="Masukkan mobile phone"
                labelRequired
                disabled={isDetail}
                error={errors.mobile_phone?.message}
                {...register('mobile_phone')}
              />

              <Input
                label="Fax"
                placeholder="Masukkan nomor fax"
                disabled={isDetail}
                error={errors.fax?.message}
                {...register('fax')}
              />

              <Input label="Status Perusahaan" disabled={true} {...register('company_status')} />

              <Input
                label="Titik Koordinat"
                placeholder="Masukkan titik koordinat"
                labelRequired
                disabled={isDetail}
                error={errors.coordinate?.message}
                {...register('coordinate')}
              />

              <Combobox
                label="Kota"
                options={CITY_OPTIONS}
                value={(values.city as string) || ''}
                onChange={(val: string) => setValue('city', val, { shouldValidate: true })}
                disabled={isDetail}
                required
                error={errors.city?.message}
                placeholder="Pilih kota..."
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-border-primary">
              <Button
                type="button"
                variant="secondary"
                onClick={() => (isDetail ? onCancel() : setShowCancelModal(true))}
                disabled={isSubmitting}
              >
                Kembali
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
        onConfirm={onCancel}
        title="Batalkan Perubahan"
        description="Apakah Anda yakin ingin membatalkan perubahan? Data yang belum disimpan akan hilang."
        confirmText="Ya, Batalkan"
        cancelText="Kembali"
        variant="warning"
      />

      <ConfirmationModal
        open={showSaveModal}
        onOpenChange={setShowSaveModal}
        onConfirm={handleConfirmSave}
        title={initialData ? 'Simpan Perubahan' : 'Simpan Data Baru'}
        description={
          initialData
            ? 'Apakah Anda yakin ingin menyimpan perubahan data kontraktor ini? Pastikan data yang dimasukkan sudah benar.'
            : 'Apakah Anda yakin ingin menyimpan data kontraktor baru ini? Pastikan semua data sudah benar.'
        }
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        variant="default"
      />
    </div>
  )
}
