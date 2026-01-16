'use client'

import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import Image from 'next/image'

import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

import { Button, Input, Label, Textarea, Typography } from '@/components/atoms'
import { Combobox, FileUploader } from '@/components/molecules'
import { UserDataForm } from '@/types/user'

const userSchema = z.object({
  username: z.string().min(1, 'Username wajib diisi'),
  password: z.string().min(1, 'Password wajib diisi'),
  email: z.string().email('Email tidak valid').min(1, 'Email wajib diisi'),
  nama: z.string().min(1, 'Nama wajib diisi'),
  no_hp: z.string().min(1, 'No HP wajib diisi'),
  group_name: z.string().min(1, 'Group wajib diisi'),
  photo: z.string(),
  unit_id: z.string().min(1, 'Unit wajib diisi'),
  nip: z.string(),
  pernr: z.string(),
  position: z.string(),
  unit_code: z.string(),
  unit: z.string(),
  address: z.string(),
  fax: z.string(),
  category: z.string(),
  city: z.string(),
  parent: z.string(),
  level: z.string(),
  unit_type: z.string(),
  iam_code: z.string(),
  process_category: z.string(),
  is_active: z.boolean(),
})

type UserFormData = z.infer<typeof userSchema>

interface UserFormProps {
  initialData?: UserDataForm | null
  onSave: (data: UserDataForm) => void
  onCancel: () => void
  isDetail?: boolean
  unitOptions: { label: string; value: string }[]
  groupOptions: { label: string; value: string }[]
}

export function UserForm({
  initialData,
  onSave,
  onCancel,
  unitOptions,
  groupOptions,
}: UserFormProps) {
  const [photoPreview, setPhotoPreview] = useState<string>('')

  const {
    handleSubmit,
    setValue,
    control,
    register,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      username: '',
      password: '',
      email: '',
      nama: '',
      no_hp: '',
      group_name: '',
      photo: '',
      unit_id: '',
      nip: '',
      pernr: '',
      position: '',
      unit_code: '',
      unit: '',
      address: '',
      fax: '',
      category: '',
      city: '',
      parent: '',
      level: '',
      unit_type: '',
      iam_code: '',
      process_category: '',
      is_active: false,
    },
  })

  useEffect(() => {
    if (initialData) {
      Object.keys(initialData).forEach((key) => {
        setValue(key as keyof UserDataForm, initialData[key as keyof UserDataForm])
      })

      // if (initialData.photo) {
      //   setPhotoPreview(initialData.photo)
      // }
    }
  }, [initialData, setValue])

  const onSubmit = (data: UserDataForm) => {
    onSave(data)
  }

  return (
    <div className="space-y-6 my-3 md:my-6 mx-4 md:mx-8">
      <div className="bg-white rounded-xl border border-border-primary shadow-sm overflow-hidden">
        <div className="bg-gray-50/50 px-6 py-4 border-b border-border-primary">
          <Typography variant="h3" className="text-lg font-bold text-text-primary">
            {initialData ? 'Ubah User' : 'Tambah User'}
          </Typography>
          <Typography variant="p" className="text-sm text-text-secondary mt-1">
            {initialData
              ? 'Perbarui informasi user yang sudah ada.'
              : 'Lengkapi formulir di bawah untuk menambahkan user baru.'}
          </Typography>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Username <span className="text-error">*</span>
                </Label>
                <Input
                  {...register('username')}
                  className="w-full"
                  placeholder="Masukkan username"
                />
                {errors.username && <p className="text-sm text-error">{errors.username.message}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Password <span className="text-error">*</span>
                </Label>
                <Input
                  type="password"
                  {...register('password')}
                  className="w-full"
                  placeholder="Masukkan password"
                />
                {errors.password && <p className="text-sm text-error">{errors.password.message}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Email <span className="text-error">*</span>
                </Label>
                <Input
                  type="email"
                  {...register('email')}
                  className="w-full"
                  placeholder="Masukkan email"
                />
                {errors.email && <p className="text-sm text-error">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  Nama <span className="text-error">*</span>
                </Label>
                <Input {...register('nama')} className="w-full" placeholder="Masukkan nama" />
                {errors.nama && <p className="text-sm text-error">{errors.nama.message}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">
                  No HP <span className="text-error">*</span>
                </Label>
                <Input {...register('no_hp')} className="w-full" placeholder="Masukkan no HP" />
                {errors.no_hp && <p className="text-sm text-error">{errors.no_hp.message}</p>}
              </div>

              <div className="space-y-2">
                <Controller
                  name="group_name"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Combobox
                      label="Group"
                      options={groupOptions}
                      value={value}
                      onChange={onChange}
                      required
                      placeholder="Pilih group"
                      error={errors.group_name?.message}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Controller
                  name="unit_id"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Combobox
                      label="Unit"
                      options={unitOptions}
                      value={value}
                      onChange={onChange}
                      required
                      placeholder="Pilih unit"
                      error={errors.unit_id?.message}
                    />
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">NIP</Label>
                <Input {...register('nip')} className="w-full" placeholder="Masukkan NIP" />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">Personal Number</Label>
                <Input
                  {...register('pernr')}
                  className="w-full"
                  placeholder="Masukkan Personal Number"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">Jabatan</Label>
                <Input
                  {...register('position')}
                  className="w-full"
                  placeholder="Masukkan jabatan"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label className="text-sm font-medium text-text-primary">Alamat</Label>
                <Textarea
                  {...register('address')}
                  className="w-full"
                  placeholder="Masukkan alamat"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">Kota</Label>
                <Input {...register('city')} className="w-full" placeholder="Masukkan kota" />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-text-primary">Fax</Label>
                <Input {...register('fax')} className="w-full" placeholder="Masukkan fax" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <div className="flex items-center gap-4">
                  <Controller
                    name="photo"
                    control={control}
                    render={({ field: { onChange } }) => (
                      <FileUploader
                        label="Upload Foto"
                        onChange={onChange}
                        accept="image/*"
                        helperText="Format file: .png, .jpg, .jpeg. Maksimal 2MB"
                      />
                    )}
                  />
                </div>
                {photoPreview && (
                  <div className="mt-2">
                    <Image
                      src={photoPreview}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg border border-border-primary"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-border-primary">
              <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting} className="min-w-30">
                Simpan Data
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
