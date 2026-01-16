'use client'

import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { ChevronDown } from 'lucide-react'
import * as z from 'zod'

import {
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Typography,
} from '@/components/atoms'
import { InfoBanner } from '@/components/molecules'
import { cn } from '@/lib'
import { JobSubFormData } from '@/types/master/jobs'

const jobSubSchema = z
  .object({
    name: z.string().min(1, 'Nama pekerjaan wajib diisi'),
    sub: z.union([z.literal(2), z.literal(3)]),
    riskCategory: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.sub === 3 && !data.riskCategory) {
        return false
      }
      return true
    },
    {
      message: 'Kategori risiko wajib diisi untuk Sub 3',
      path: ['riskCategory'],
    },
  )

interface JobSubFormProps {
  onSave: (data: JobSubFormData) => void
  onCancel: () => void
  parentName?: string
  parentLevel?: 1 | 2 | 3 | 4
  initialData?: Partial<JobSubFormData>
}

const riskCategories = ['Risiko Rendah', 'Risiko Sedang', 'Risiko Tinggi']

export function JobSubForm({
  onSave,
  onCancel,
  parentName,
  parentLevel,
  initialData,
}: JobSubFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<JobSubFormData>({
    resolver: zodResolver(jobSubSchema),
    defaultValues: {
      name: initialData?.name || '',
      sub: initialData?.sub || 2,
      riskCategory: initialData?.riskCategory || '',
    },
  })

  const selectedSub = useWatch({ control, name: 'sub' })
  const selectedRiskCategory = useWatch({ control, name: 'riskCategory' })

  const [subOpen, setSubOpen] = useState(false)
  const [riskOpen, setRiskOpen] = useState(false)

  const onSubmit = (data: JobSubFormData) => {
    onSave({ ...data, parentLevel: parentLevel })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      <div className="flex items-center justify-between px-6 pt-2 pb-0 md:pt-6">
        <div>
          <Typography variant="h3" className="text-xl font-bold text-text-primary">
            {initialData ? 'Ubah Sub Pekerjaan' : 'Tambah Sub Pekerjaan'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi detail sub pekerjaan.'
              : 'Lengkapi formulir di bawah untuk menambahkan sub pekerjaan baru.'}
          </Typography>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {parentName && (
            <InfoBanner title="Informasi Parent/Induk">
              <div className="flex items-center gap-1">
                <span className="hidden md:block">
                  Anda sedang menambahkan item pekerjaan baru pada induk:
                </span>
                <span className="font-semibold text-xs text-primary">{parentName}</span>
              </div>
            </InfoBanner>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label required>Nama Pekerjaan</Label>
              <Input
                {...register('name')}
                placeholder="Masukkan nama pekerjaan"
                error={errors.name?.message}
                className="!mt-0.5"
              />
            </div>

            {parentLevel !== 1 && (
              <div className="space-y-1.5">
                <Label required>Jenis Pekerjaan</Label>
                <Popover open={subOpen} onOpenChange={setSubOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        'mt-0.5 w-full justify-between h-10 px-3 transition-all text-left font-normal border hover:border-2 border-border-primary bg-bg-primary text-sm hover:bg-bg-primary text-text-primary hover:text-text-secondary',
                        !selectedSub && 'text-text-primary',
                        errors.sub && 'border-error ring-1 ring-error',
                      )}
                    >
                      <span className="truncate">
                        {selectedSub === 2
                          ? 'Item Pekerjaan Utama (Hanya Nama)'
                          : selectedSub === 3
                            ? 'Item dengan Penilaian Risiko'
                            : 'Pilih jenis item pekerjaan'}
                      </span>
                      <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[var(--radix-popover-trigger-width)] min-w-[var(--radix-popover-trigger-width)] p-1 border-border-primary shadow-md overflow-hidden"
                    align="start"
                  >
                    <div className="flex flex-col gap-1">
                      <Button
                        type="button" // Biasakan tambah type button agar tidak trigger submit
                        variant="multiline"
                        size="sm"
                        onClick={() => {
                          setValue('sub', 2, { shouldValidate: true })
                          setSubOpen(false)
                        }}
                        className={cn(
                          'justify-start whitespace-normal text-left flex flex-col items-start gap-0.5 h-auto py-2',
                          selectedSub === 2 && 'bg-primary/10 text-primary font-semibold',
                        )}
                      >
                        <span className="text-sm">Item Pekerjaan Utama</span>
                        <span className="text-[10px] opacity-60 font-medium">
                          Hanya berisi nama pekerjaan tanpa penilaian risiko.
                        </span>
                      </Button>
                      <Button
                        type="button"
                        variant="multiline"
                        size="sm"
                        onClick={() => {
                          setValue('sub', 3, { shouldValidate: true })
                          setSubOpen(false)
                        }}
                        className={cn(
                          'justify-start whitespace-normal text-left flex flex-col items-start gap-0.5 h-auto py-2',
                          selectedSub === 3 && 'bg-primary/10 text-primary font-semibold',
                        )}
                      >
                        <span className="text-sm">Item dengan Penilaian Risiko</span>
                        <span className="text-[10px] opacity-60 font-medium">
                          Memerlukan pemilihan kategori risiko (R/S/T).
                        </span>
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
                {errors.sub && (
                  <p className="text-xs font-medium text-error mt-1">{errors.sub.message}</p>
                )}
              </div>
            )}

            {selectedSub === 3 && (
              <div className="space-y-1.5 animate-in fade-in duration-300">
                <Label required>Pilih Tingkat Risiko</Label>
                <Popover open={riskOpen} onOpenChange={setRiskOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        'w-full justify-between h-9 px-3 transition-all text-left font-normal border-border-primary hover:bg-bg-primary',
                        !selectedRiskCategory && 'text-text-secondary',
                        errors.riskCategory && 'border-error ring-1 ring-error',
                      )}
                    >
                      <span>{selectedRiskCategory || 'Pilih tingkat risiko pekerjaan'}</span>
                      <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-[var(--radix-popover-trigger-width)] min-w-[var(--radix-popover-trigger-width)] p-1 border-border-primary shadow-md overflow-hidden"
                    align="start"
                  >
                    <div className="flex flex-col gap-1">
                      {riskCategories.map((category) => (
                        <Button
                          key={category}
                          type="button"
                          variant="multiline"
                          size="sm"
                          onClick={() => {
                            setValue('riskCategory', category, { shouldValidate: true })
                            setRiskOpen(false)
                          }}
                          className={cn(
                            'justify-start font-medium px-3 h-9',
                            selectedRiskCategory === category
                              ? 'bg-primary/10 text-primary font-bold'
                              : 'hover:bg-gray-50',
                          )}
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
                {errors.riskCategory && (
                  <p className="text-xs font-medium text-error mt-1">
                    {errors.riskCategory.message}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row w-full items-center justify-end gap-3 px-6 pb-6 pt-0">
          <Button type="button" variant="ghost" onClick={onCancel} className="w-full md:w-auto">
            Batal
          </Button>
          <Button type="submit" variant="default" className="w-full md:w-auto min-w-[120px]">
            Simpan
          </Button>
        </div>
      </form>
    </div>
  )
}
