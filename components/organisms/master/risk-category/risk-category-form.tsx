'use client'

import { useEffect, useState } from 'react'
import { Resolver, useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle, ChevronDown, Circle } from 'lucide-react'
import { z } from 'zod'

import {
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from '@/components/atoms'
import { ConfirmationModal, InfoBanner } from '@/components/molecules'
import { cn } from '@/lib'

const riskCategorySchema = z.object({
  min_value: z.coerce
    .number()
    .min(0, 'Nilai minimal tidak boleh kurang dari 0')
    .max(100, 'Nilai minimal tidak boleh lebih dari 100'),
  max_value: z.coerce
    .number()
    .min(0, 'Nilai maksimal tidak boleh kurang dari 0')
    .max(100, 'Nilai maksimal tidak boleh lebih dari 100'),
  description: z.string().min(1, 'Risiko wajib dipilih'),
})

export type RiskCategoryFormData = z.infer<typeof riskCategorySchema>

interface RiskCategoryFormProps {
  initialData?: RiskCategoryFormData | null
  onSave: (data: RiskCategoryFormData) => void
  onCancel: () => void
}

const RISK_LEVEL_OPTIONS = [
  { value: 'Sangat Rendah', label: 'Sangat Rendah', color: 'text-green-500' },
  { value: 'Rendah', label: 'Rendah', color: 'text-blue-500' },
  { value: 'Sedang', label: 'Sedang', color: 'text-yellow-500' },
  { value: 'Tinggi', label: 'Tinggi', color: 'text-orange-500' },
  { value: 'Ekstrem', label: 'Ekstrem', color: 'text-red-500' },
]

export function RiskCategoryForm({ initialData, onSave, onCancel }: RiskCategoryFormProps) {
  const [openRiskSelect, setOpenRiskSelect] = useState(false)
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [pendingData, setPendingData] = useState<RiskCategoryFormData | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<RiskCategoryFormData>({
    resolver: zodResolver(riskCategorySchema) as Resolver<RiskCategoryFormData>,
    defaultValues: {
      min_value: 0,
      max_value: 0,
      description: '',
    },
  })

  useEffect(() => {
    if (initialData) {
      setValue('min_value', initialData.min_value)
      setValue('max_value', initialData.max_value)
      setValue('description', initialData.description)
    }
  }, [initialData, setValue])

  const currentDescription = watch('description')
  const currentRiskLabel =
    RISK_LEVEL_OPTIONS.find((r) => r.value === currentDescription)?.label || 'Pilih Risiko'

  const onSubmit = (data: RiskCategoryFormData) => {
    setPendingData(data)
    setShowSaveDialog(true)
  }

  const handleConfirmSave = () => {
    if (pendingData) {
      onSave(pendingData)
      setShowSaveDialog(false)
    }
  }

  return (
    <div className="space-y-6 p-4 md:p-3">
      <InfoBanner>
        Data kategori risiko ini akan digunakan untuk proses penilaian risiko di seluruh sistem.
        Pastikan nilai minimal dan maksimal tidak tumpang tindih dengan kategori lain.
      </InfoBanner>

      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {initialData ? 'Ubah Kategori Risiko' : 'Tambah Kategori Risiko'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi kategori risiko yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan kategori risiko baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Nilai Minimal"
                type="number"
                placeholder="0"
                labelRequired
                error={errors.min_value?.message}
                {...register('min_value')}
              />

              <Input
                label="Nilai Maksimal"
                type="number"
                placeholder="100"
                labelRequired
                error={errors.max_value?.message}
                {...register('max_value')}
              />

              <div className="col-span-1 md:col-span-2 space-y-2">
                <Label required>Tingkat Risiko</Label>
                <Popover open={openRiskSelect} onOpenChange={setOpenRiskSelect}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={openRiskSelect}
                      className={cn(
                        'w-full justify-between h-10 px-3 placeholder:text-text-secondary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-primary focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 transition-all text-left font-normal border border-border-primary bg-bg-primary hover:bg-bg-primary hover:text-text-secondary hover:border-border-primary hover:ring-offset-bg-quaternary hover:scale-100',
                        !currentDescription && 'text-text-secondary',
                        errors.description && 'border-error ring-1 ring-error',
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {currentDescription ? (
                          <Circle
                            className={cn(
                              'size-2.5 fill-current',
                              RISK_LEVEL_OPTIONS.find((r) => r.value === currentDescription)?.color,
                            )}
                          />
                        ) : null}
                        {currentRiskLabel}
                      </span>
                      <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[--radix-popover-trigger-width] p-1 border border-border-primary"
                    align="start"
                  >
                    <div className="max-h-60 overflow-y-auto p-1 space-y-1">
                      {RISK_LEVEL_OPTIONS.map((option) => {
                        const isSelected = currentDescription === option.value
                        return (
                          <Button
                            key={option.value}
                            variant="ghost"
                            className={cn(
                              'w-full justify-start font-normal px-2.5',
                              isSelected && 'bg-success-bg text-text-primary font-medium',
                            )}
                            onClick={() => {
                              setValue('description', option.value, { shouldValidate: true })
                              setOpenRiskSelect(false)
                            }}
                          >
                            <Circle className={cn('mr-2 size-2.5 fill-current', option.color)} />
                            {option.label}
                            {isSelected && <CheckCircle className="ml-auto size-4 text-primary" />}
                          </Button>
                        )
                      })}
                    </div>
                  </PopoverContent>
                </Popover>
                {errors.description && (
                  <p className="text-xs font-medium text-error">{errors.description.message}</p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-border-primary">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  if (isDirty) {
                    setShowCancelDialog(true)
                  } else {
                    onCancel()
                  }
                }}
                disabled={isSubmitting}
              >
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
                Simpan Data
              </Button>
            </div>
          </form>
        </div>
      </div>

      <ConfirmationModal
        open={showSaveDialog}
        onOpenChange={setShowSaveDialog}
        title={initialData ? 'Simpan Perubahan?' : 'Tambah Kategori Risiko?'}
        description={
          initialData
            ? 'Apakah Anda yakin ingin menyimpan perubahan pada kategori risiko ini?'
            : 'Apakah Anda yakin ingin menambahkan kategori risiko baru ini?'
        }
        variant="default"
        confirmText="Simpan"
        cancelText="Batal"
        onConfirm={handleConfirmSave}
        isLoading={isSubmitting}
      />
      <ConfirmationModal
        open={showCancelDialog}
        onOpenChange={setShowCancelDialog}
        title="Batalkan Perubahan?"
        description="Anda memiliki perubahan yang belum disimpan. Apakah Anda yakin ingin membatalkan?"
        variant="warning"
        confirmText="Ya, Batalkan"
        cancelText="Kembali"
        onConfirm={onCancel}
      />
    </div>
  )
}
