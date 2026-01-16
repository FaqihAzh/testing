'use client'

import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { MapPin } from 'lucide-react'

import { Button, Input, Label, Typography } from '@/components/atoms'
import {
  Combobox,
  ConfirmationModal,
  DatePicker,
  InfoBanner,
  SelectBox,
} from '@/components/molecules'
import { cn } from '@/lib'
import { Selection, SelectionFormData, selectionSchema } from '@/types/selection'

interface SelectionFormProps {
  initialData?: Selection | null
  onSave: (data: SelectionFormData) => void
  onCancel: () => void
  isDetail?: boolean
}

const WORK_SCOPE_OPTIONS = [
  { label: 'Pekerjaan Sipil', value: 'sipil', risk: 'Risiko Sedang' },
  { label: 'Pekerjaan Mekanikal', value: 'mekanikal', risk: 'Risiko Tinggi' },
  { label: 'Pekerjaan Elektrikal', value: 'elektrikal', risk: 'Risiko Tinggi' },
  { label: 'Pekerjaan Pembersihan', value: 'pembersihan', risk: 'Risiko Rendah' },
  { label: 'Pekerjaan Konstruksi Jaringan', value: 'konstruksi', risk: 'Risiko Ekstrem' },
]

const FIELD_OPTIONS = ['Distribusi', 'Transmisi', 'Pembangkitan', 'Lainnya']
const UNIT_OPTIONS = ['PLN UID Jakarta Raya', 'PLN UP3 Menteng', 'PLN UP3 Gambir']
const CONTRACTOR_OPTIONS = ['PT GIBRAN GAMALAMA MANDIRI', 'PT ABC JAYA', 'PT MAJU MAPAN']
const DIRECTOR_OPTIONS = ['Ahmad Yani', 'Budi Santoso', 'Cecep Supriatna', 'ADMINISTRATOR']
const SUPERVISOR_OPTIONS = ['Doni Tata', 'Eko Prasetyo', 'Fajar Ramadhan', 'ADMINISTRATOR']
const K3_SUPERVISOR_OPTIONS = ['Guntur Bumi', 'Heri Wijaya', 'Iwan Fals', 'Sony Rusnandi']
const K3L_OPTIONS = ['Jajang Mulyana', 'Kiki Saputri', 'Lely Anggraeni']

export function SelectionForm({
  initialData,
  onSave,
  onCancel,
  isDetail = false,
}: SelectionFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<SelectionFormData>({
    resolver: zodResolver(selectionSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      work_scopes: [],
      contract_title: '',
      field: '',
      work_unit: '',
      risk_category: '',
      contractor: '',
      work_director: '',
      work_supervisor: '',
      h3_supervisor: '',
      k3l: '',
      director_email: '',
      spk_no: '',
      contract_amendment_no: '',
      work_location: '',
      start_date: '',
      end_date: '',
      total_days: 0,
    },
  })

  useEffect(() => {
    if (initialData) {
      console.log('Resetting form with initialData:', initialData)
      reset({
        work_scopes: initialData.work_scopes || [],
        contract_title: initialData.contract_title || '',
        field: initialData.field || '',
        work_unit: initialData.work_unit || '',
        risk_category: initialData.risk_category || '',
        contractor: initialData.contractor || '',
        work_director: initialData.work_director || '',
        work_supervisor: initialData.work_supervisor || '',
        h3_supervisor: initialData.h3_supervisor || '',
        k3l: initialData.k3l || '',
        director_email: initialData.director_email || '',
        spk_no: initialData.spk_no || '',
        contract_amendment_no: initialData.contract_amendment_no || '',
        work_location: initialData.work_location || '',
        start_date: initialData.start_date || '',
        end_date: initialData.end_date || '',
        total_days: initialData.total_days || 0,
      })
    }
  }, [initialData, reset])

  const workScopes = useWatch({ control, name: 'work_scopes' })
  const startDate = useWatch({ control, name: 'start_date' })
  const endDate = useWatch({ control, name: 'end_date' })
  const riskCategory = useWatch({ control, name: 'risk_category' })
  const totalDays = useWatch({ control, name: 'total_days' })
  const fieldWatcher = useWatch({ control, name: 'field' })
  const unitWatcher = useWatch({ control, name: 'work_unit' })
  const contractorWatcher = useWatch({ control, name: 'contractor' })
  const directorWatcher = useWatch({ control, name: 'work_director' })
  const supervisorWatcher = useWatch({ control, name: 'work_supervisor' })
  const h3SupervisorWatcher = useWatch({ control, name: 'h3_supervisor' })
  const k3lWatcher = useWatch({ control, name: 'k3l' })

  useEffect(() => {
    if (workScopes && workScopes.length > 0) {
      const selectedRisks = workScopes.map(
        (val) => WORK_SCOPE_OPTIONS.find((opt) => opt.value === val)?.risk || 'Risiko Rendah',
      )

      const riskPriority: Record<string, number> = {
        'Risiko Ekstrem': 4,
        'Risiko Tinggi': 3,
        'Risiko Sedang': 2,
        'Risiko Rendah': 1,
      }

      const highestRisk = selectedRisks.reduce(
        (prev, curr) => (riskPriority[curr] > riskPriority[prev] ? curr : prev),
        'Risiko Rendah',
      )

      setValue('risk_category', highestRisk)
    } else if (!initialData) {
      setValue('risk_category', '')
    }
  }, [workScopes, setValue, initialData])

  // Auto-calculate total days
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)

      if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end >= start) {
        const diffTime = Math.abs(end.getTime() - start.getTime())
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
        setValue('total_days', diffDays)
      } else {
        setValue('total_days', 0)
      }
    }
  }, [startDate, endDate, setValue])

  const [showCancelModal, setShowCancelModal] = useState(false)
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [pendingData, setPendingData] = useState<SelectionFormData | null>(null)

  const onSubmit = (data: SelectionFormData) => {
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
    <div className="space-y-6 ">
      {!isDetail && (
        <InfoBanner>
          Lengkapi formulir di bawah ini untuk menambahkan atau mengubah data seleksi kontrak.
          Pastikan semua informasi yang bertanda bintang (*) sudah diisi.
        </InfoBanner>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Section 1: Informasi Pekerjaan */}
        <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border-primary bg-gray-50/50">
            <Typography variant="h4" className="text-base font-bold text-text-primary">
              Informasi Pekerjaan
            </Typography>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label required className="mb-2 block">
                Lingkup Pekerjaan
              </Label>
              <SelectBox
                options={WORK_SCOPE_OPTIONS}
                selectedValues={workScopes || []}
                onChange={(vals) => setValue('work_scopes', vals)}
                placeholder="Pilih lingkup pekerjaan..."
                className={cn(isDetail && 'opacity-70 pointer-events-none')}
                error={errors.work_scopes?.message}
              />
              <p className="text-xs text-text-secondary">
                Pilih jenis lingkup pekerjaan yang sesuai.
              </p>
              {errors.work_scopes && (
                <p className="text-xs font-medium text-error">{errors.work_scopes.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Input
                label="Judul Kontrak"
                labelRequired
                placeholder="Masukkan judul kontrak"
                disabled={isDetail}
                helperText="Sesuai dengan SPK/Kontrak resmi."
                error={errors.contract_title?.message}
                {...register('contract_title')}
              />
            </div>

            <Combobox
              label="Bidang"
              options={FIELD_OPTIONS}
              value={fieldWatcher || ''}
              onChange={(val: string) => setValue('field', val)}
              disabled={isDetail}
              required
              error={errors.field?.message}
              placeholder="Pilih bidang..."
            />

            <Combobox
              label="Unit Pekerjaan"
              options={UNIT_OPTIONS}
              value={unitWatcher || ''}
              onChange={(val: string) => setValue('work_unit', val)}
              disabled={isDetail}
              required
              error={errors.work_unit?.message}
              placeholder="Pilih unit..."
            />

            <Input
              label="Kategori Risiko"
              labelRequired
              disabled={true}
              value={riskCategory || ''}
              placeholder="Otomatis terisi..."
              helperText="Berdasarkan hasil lingkup pekerjaan."
            />

            <div className="space-y-2">
              <Combobox
                label="Kontraktor"
                options={CONTRACTOR_OPTIONS}
                value={contractorWatcher || ''}
                onChange={(val: string) => setValue('contractor', val)}
                disabled={isDetail}
                required
                error={errors.contractor?.message}
                placeholder="Pilih kontraktor..."
              />
              <p className="text-[11px] text-text-secondary">
                Pilih kontraktor melalui database workflow.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Struktur Pengawasan & K3 */}
        <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border-primary bg-gray-50/50">
            <Typography variant="h4" className="text-base font-bold text-text-primary">
              Struktur Pengawasan & K3
            </Typography>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Combobox
              label="Direksi Pekerjaan"
              options={DIRECTOR_OPTIONS}
              value={directorWatcher || ''}
              onChange={(val: string) => setValue('work_director', val)}
              disabled={isDetail}
              required
              error={errors.work_director?.message}
              placeholder="Pilih direksi..."
            />

            <Combobox
              label="Pengawas Pekerjaan"
              options={SUPERVISOR_OPTIONS}
              value={supervisorWatcher || ''}
              onChange={(val: string) => setValue('work_supervisor', val)}
              disabled={isDetail}
              required
              error={errors.work_supervisor?.message}
              placeholder="Pilih pengawas..."
            />

            <div className="space-y-2">
              <Combobox
                label="Pengawas K3"
                options={K3_SUPERVISOR_OPTIONS}
                value={h3SupervisorWatcher || ''}
                onChange={(val: string) => setValue('h3_supervisor', val)}
                disabled={isDetail}
                required
                error={errors.h3_supervisor?.message}
                placeholder="Pilih pengawas K3..."
              />
              <p className="text-[11px] text-text-secondary">Opsional, dapat diisi menyusul.</p>
            </div>

            <Combobox
              label="K3L"
              options={K3L_OPTIONS}
              value={k3lWatcher || ''}
              onChange={(val: string) => setValue('k3l', val)}
              disabled={isDetail}
              required
              error={errors.k3l?.message}
              placeholder="Pilih K3L..."
            />

            <div className="md:col-span-2 space-y-2">
              <Input
                label="Email Direksi"
                type="email"
                placeholder="Masukkan email direksi"
                disabled={isDetail}
                helperText="Email untuk notifikasi dan persetujuan sistem."
                error={errors.director_email?.message}
                {...register('director_email')}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Administrasi Kontrak */}
        <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border-primary bg-gray-50/50">
            <Typography variant="h4" className="text-base font-bold text-text-primary">
              Administrasi Kontrak
            </Typography>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Input
                label="No. SPK"
                labelRequired
                placeholder="Contoh: 0045/SPK/DIREKSI/2026"
                disabled={isDetail}
                helperText="Format: 0045/SPK/DIREKSI-JMS/2026."
                error={errors.spk_no?.message}
                {...register('spk_no')}
              />
            </div>

            <div className="space-y-2">
              <Input
                label="No. Amandemen Kontrak"
                placeholder="Masukkan no amandemen (opsional)"
                disabled={isDetail}
                helperText="Kosongkan jika tidak ada amandemen."
                error={errors.contract_amendment_no?.message}
                {...register('contract_amendment_no')}
              />
            </div>
          </div>
        </div>

        {/* Section 4: Lokasi & Durasi */}
        <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-border-primary bg-gray-50/50">
            <Typography variant="h4" className="text-base font-bold text-text-primary">
              Lokasi & Durasi
            </Typography>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 space-y-2">
              <Input
                label="Lokasi Pekerjaan"
                labelRequired
                placeholder="Cari lokasi atau masukkan manual"
                leftIcon={<MapPin className="size-4 text-text-secondary" />}
                disabled={isDetail}
                helperText="Alamat lengkap lokasi pelaksanaan pekerjaan."
                error={errors.work_location?.message}
                {...register('work_location')}
              />
            </div>

            <div className="space-y-2">
              <DatePicker
                label="Tanggal Awal"
                required
                disabled={isDetail}
                error={errors.start_date?.message}
                date={startDate ? new Date(startDate) : undefined}
                setDate={(date) => {
                  setValue('start_date', date ? date.toISOString() : '')
                }}
                maxDate={new Date(endDate)}
              />
            </div>

            <div className="space-y-2">
              <DatePicker
                label="Tanggal Selesai"
                required
                disabled={isDetail}
                error={errors.end_date?.message}
                date={endDate ? new Date(endDate) : undefined}
                setDate={(date) => {
                  setValue('end_date', date ? date.toISOString() : '')
                }}
                minDate={new Date(startDate)}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <Input
                label="Total Hari"
                labelRequired
                disabled={true}
                value={totalDays ? `${totalDays} hari` : ''}
                placeholder="0 hari"
                helperText="Dihitung otomatis berdasarkan tanggal mulai dan selesai."
                error={errors.total_days?.message}
                className="bg-gray-50 font-semibold"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row gap-3 items-center justify-center  md:justify-end pt-0 md:pt-6 w-full">
          <Button
            type="button"
            variant="outline"
            onClick={() => (isDetail ? onCancel() : setShowCancelModal(true))}
            className="w-full md:w-fit"
          >
            Batal
          </Button>
          {!isDetail && (
            <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-fit md:justify-end">
              <Button
                type="button"
                variant="secondary"
                onClick={() => console.log('Draft')}
                className="w-full md:w-fit"
              >
                Simpan Draft
              </Button>
              <Button
                type="submit"
                className="w-full md:w-fit bg-primary hover:bg-primary/90 text-white shadow-md"
              >
                Simpan & Lanjutkan
              </Button>
            </div>
          )}
        </div>
      </form>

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
            ? 'Apakah Anda yakin ingin menyimpan perubahan data seleksi ini? Pastikan data yang dimasukkan sudah benar.'
            : 'Apakah Anda yakin ingin menyimpan data seleksi baru ini? Pastikan semua data sudah benar.'
        }
        confirmText={initialData ? 'Ya, Simpan' : 'Ya, Tambahkan'}
        cancelText="Batal"
        variant="default"
      />
    </div>
  )
}
