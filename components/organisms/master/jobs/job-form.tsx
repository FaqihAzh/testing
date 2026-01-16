'use client'

import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import * as z from 'zod'

import { Button, Input, Label, Typography } from '@/components/atoms'
import { JobFormData } from '@/types/master/jobs'

const jobSchema = z.object({
  name: z.string().min(1, 'Nama pekerjaan wajib diisi'),
})

interface JobFormProps {
  onSave: (data: JobFormData) => void
  onCancel: () => void
  initialData?: JobFormData
}

export function JobForm({ onSave, onCancel, initialData }: JobFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: initialData,
  })

  const onSubmit = (data: JobFormData) => {
    onSave(data)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-border-primary bg-gray-50/50">
        <div>
          <Typography variant="h3" className="text-xl font-bold text-text-primary">
            {initialData ? 'Ubah Data Bidang' : 'Tambah Data Bidang'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi data bidang yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan data bidang baru.'}
          </Typography>
        </div>
        <Button
          variant="unstyled"
          size="icon"
          onClick={onCancel}
          className="size-8 rounded-full hover:bg-gray-100 transition-all"
        >
          <X className="size-5" />
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1">
        <div className="p-6 space-y-4 flex-1">
          <div className="space-y-1.5">
            <Label required>Nama Bidang Pekerjaan</Label>
            <Input
              {...register('name')}
              placeholder="Masukkan nama bidang pekerjaan"
              error={errors.name?.message}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t border-border-primary bg-bg-secondary">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Batal
          </Button>
          <Button type="submit" variant="default" className="min-w-[120px]">
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </div>
  )
}
