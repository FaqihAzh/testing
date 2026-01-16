'use client'

import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import Image from 'next/image'
import Link from 'next/link'

import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Lock, LogIn } from 'lucide-react'
import * as z from 'zod'

import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/atoms'
import {
  kategoriProsesOptions,
  perusahaanIndukOptions,
  statusPerusahaanOptions,
  subUnitPendaftaranOptions,
  unitPendaftaranOptions,
} from '@/lib'
import { SignupFormSchema } from '@/lib/schema/zod/auth'

export const SignupTemplate = () => {
  const [toggleShowPass, setToggleShowPass] = useState(false)
  const [toggleShowPassConfirm, setToggleShowPassConfirm] = useState(false)
  const form = useForm<z.infer<typeof SignupFormSchema>>({
    resolver: zodResolver(SignupFormSchema),
    defaultValues: {
      nomorNpwp: '',
      namaPerusahaan: '',
      statusPerusahaan: undefined,
      perusahaanInduk: '',
      namaDirektur: '',
      alamatPerusahaan: '',
      kodePos: '',
      telepon: '',
      alamatEmailPerusahaan: '',
      unitPendaftaran: '',
      subUnitPendaftaran: '',
      kategoriProses: '',
      password: '',
      confirmPassword: '',
      captcha: '',
    },
  })

  const statusPerusahaan = form.watch('statusPerusahaan')
  const isPerusahaanIndukDisabled = !statusPerusahaan || statusPerusahaan === 'kantor_cabang'

  function onSubmit(data: z.infer<typeof SignupFormSchema>) {
    console.log(data)
  }
  return (
    <div className="w-full h-fit p-4 bg-white flex flex-col gap-4 items-center">
      <Image src="/images/pln-logo-signup.png" alt="logo-pln" width={100} height={10} />
      <h1 className="text-xl">Registration</h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="nomorNpwp"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-nomorNpwp" className="text-xs">
                  Nomor NPWP
                </FieldLabel>
                <InputGroup className="bg-bg-tertiary! border border-border-primary">
                  <InputGroupInput
                    {...field}
                    id="form-nomorNpwp"
                    aria-invalid={fieldState.invalid}
                    placeholder="Masukkan nomor NPWP"
                    type="number"
                    className="text-xs"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="namaPerusahaan"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-namaPerusahaan" className="text-xs">
                  Nama Perusahaan
                </FieldLabel>
                <InputGroup className="bg-bg-tertiary! border border-border-primary">
                  <InputGroupInput
                    {...field}
                    id="form-namaPerusahaan"
                    aria-invalid={fieldState.invalid}
                    placeholder="Masukkan nama perusahaan"
                    className="text-xs"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="statusPerusahaan"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel className="text-xs">Status Perusahaan</FieldLabel>
                <div className="flex gap-4 mt-2">
                  {statusPerusahaanOptions.map((option) => (
                    <label key={option.value} className="flex items-center gap-2 text-xs">
                      <input
                        {...field}
                        type="radio"
                        value={option.value}
                        checked={field.value === option.value}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="perusahaanInduk"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-perusahaanInduk" className="text-xs">
                  Perusahaan Induk
                </FieldLabel>
                <select
                  {...field}
                  id="form-perusahaanInduk"
                  disabled={isPerusahaanIndukDisabled}
                  className="w-full px-3 py-2 text-xs border border-border-primary rounded bg-bg-tertiary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">Pilih Perusahaan Induk</option>
                  {perusahaanIndukOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        <Controller
          name="namaDirektur"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-full">
              <FieldLabel htmlFor="form-namaDirektur" className="text-xs">
                Nama Direktur
              </FieldLabel>
              <InputGroup className="bg-bg-tertiary! border border-border-primary">
                <InputGroupInput
                  {...field}
                  id="form-namaDirektur"
                  aria-invalid={fieldState.invalid}
                  placeholder="Masukkan nama direktur"
                  className="text-xs"
                />
              </InputGroup>
              {fieldState.invalid && <FieldError className="text-xs" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="alamatPerusahaan"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-full">
              <FieldLabel htmlFor="form-alamatPerusahaan" className="text-xs">
                Alamat Perusahaan
              </FieldLabel>
              <InputGroup className="bg-bg-tertiary! border border-border-primary">
                <InputGroupInput
                  {...field}
                  id="form-alamatPerusahaan"
                  aria-invalid={fieldState.invalid}
                  placeholder="Masukkan alamat perusahaan"
                  className="text-xs"
                />
              </InputGroup>
              {fieldState.invalid && <FieldError className="text-xs" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="kodePos"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-kodePos" className="text-xs">
                  Kode Pos
                </FieldLabel>
                <InputGroup className="bg-bg-tertiary! border border-border-primary">
                  <InputGroupInput
                    {...field}
                    id="form-kodePos"
                    type="number"
                    aria-invalid={fieldState.invalid}
                    placeholder="Masukkan kode pos"
                    className="text-xs"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="telepon"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-telepon" className="text-xs">
                  Telepon
                </FieldLabel>
                <InputGroup className="bg-bg-tertiary! border border-border-primary">
                  <InputGroupInput
                    {...field}
                    id="form-telepon"
                    aria-invalid={fieldState.invalid}
                    placeholder="Masukkan nomor telepon"
                    type="number"
                    className="text-xs"
                  />
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        <Controller
          name="alamatEmailPerusahaan"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-full">
              <FieldLabel htmlFor="form-alamatEmailPerusahaan" className="text-xs">
                Alamat Email Perusahaan
              </FieldLabel>
              <InputGroup className="bg-bg-tertiary! border border-border-primary">
                <InputGroupInput
                  {...field}
                  id="form-alamatEmailPerusahaan"
                  aria-invalid={fieldState.invalid}
                  placeholder="Masukkan alamat email perusahaan"
                  className="text-xs"
                />
              </InputGroup>
              {fieldState.invalid && <FieldError className="text-xs" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="unitPendaftaran"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-unitPendaftaran" className="text-xs">
                  Pilih Unit Pendaftaran CSMS
                </FieldLabel>
                <select
                  {...field}
                  id="form-unitPendaftaran"
                  className="w-full px-3 py-2 text-xs border border-border-primary rounded bg-bg-tertiary"
                >
                  <option value="">Pilih Unit Pendaftaran</option>
                  {unitPendaftaranOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="subUnitPendaftaran"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-subUnitPendaftaran" className="text-xs">
                  Pilih Sub Unit Pendaftaran CSMS
                </FieldLabel>
                <select
                  {...field}
                  id="form-subUnitPendaftaran"
                  className="w-full px-3 py-2 text-xs border border-border-primary rounded bg-bg-tertiary"
                >
                  <option value="">Pilih Sub Unit Pendaftaran</option>
                  {subUnitPendaftaranOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        <Controller
          name="kategoriProses"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="w-full">
              <FieldLabel htmlFor="form-kategoriProses" className="text-xs">
                Kategori Proses
              </FieldLabel>
              <select
                {...field}
                id="form-kategoriProses"
                className="w-full px-3 py-2 text-xs border border-border-primary rounded bg-bg-tertiary"
              >
                <option value="">Pilih Kategori Proses</option>
                {kategoriProsesOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {fieldState.invalid && <FieldError className="text-xs" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-password" className="text-xs">
                  Password
                </FieldLabel>
                <InputGroup className="bg-bg-tertiary! border border-border-primary">
                  <InputGroupInput
                    {...field}
                    id="form-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Masukkan password"
                    autoComplete="off"
                    type={toggleShowPass ? 'text' : 'password'}
                    className="text-xs"
                  />
                  <InputGroupAddon>
                    <Lock color="var(--color-text-tertiary)" />
                  </InputGroupAddon>
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      aria-label="toggle-show"
                      title={toggleShowPass ? 'Hide' : 'Show'}
                      size="icon-sm"
                      onClick={() => setToggleShowPass(!toggleShowPass)}
                    >
                      {toggleShowPass ? (
                        <Eye color="var(--color-text-tertiary)" size={20} />
                      ) : (
                        <EyeOff color="var(--color-text-tertiary)" size={20} />
                      )}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="w-full">
                <FieldLabel htmlFor="form-password-confirm" className="text-xs">
                  Konfirmasi Password
                </FieldLabel>
                <InputGroup className="bg-bg-tertiary! border border-border-primary">
                  <InputGroupInput
                    {...field}
                    id="form-password-confirm"
                    aria-invalid={fieldState.invalid}
                    placeholder="Masukkan konfirmasi password"
                    autoComplete="off"
                    type={toggleShowPassConfirm ? 'text' : 'password'}
                    className="text-xs"
                  />
                  <InputGroupAddon>
                    <Lock color="var(--color-text-tertiary)" />
                  </InputGroupAddon>
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      aria-label="toggle-show"
                      title={toggleShowPassConfirm ? 'Hide' : 'Show'}
                      size="icon-sm"
                      onClick={() => setToggleShowPassConfirm(!toggleShowPassConfirm)}
                    >
                      {toggleShowPassConfirm ? (
                        <Eye color="var(--color-text-tertiary)" size={20} />
                      ) : (
                        <EyeOff color="var(--color-text-tertiary)" size={20} />
                      )}
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && (
                  <FieldError className="text-xs" errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>
        <Controller
          name="captcha"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="form-captcha" className="text-xs">
                Captcha
              </FieldLabel>
              <div className="flex gap-3">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Image
                      src="/images/captcha-example.png"
                      alt="captcha-example"
                      width={110}
                      height={10}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Klik untuk memperbarui captcha</p>
                  </TooltipContent>
                </Tooltip>
                <div className="flex-1">
                  <InputGroup className="bg-bg-tertiary!  border border-border-primary">
                    <InputGroupInput
                      placeholder="Masukkan captcha"
                      {...field}
                      id="form-captcha"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                      className="text-xs"
                    />
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError className="text-xs" errors={[fieldState.error]} />
                  )}
                </div>
              </div>
            </Field>
          )}
        />
        <Button className="flex gap-1 text-xs bg-action-primary h-fit w-full" type="submit">
          <LogIn size={16} />
          Signup
        </Button>
      </form>
      <p className="text-xs">
        Sudah memiliki akun?{' '}
        <Link href="/login" className="text-text-link">
          Login
        </Link>
      </p>
      <style>{`
        input[type='number']::-webkit-outer-spin-button,
        input[type='number']::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type='number'] {
          -moz-appearance: textfield;
        }
      `}</style>
    </div>
  )
}
