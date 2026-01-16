'use client'

import { Controller, useForm } from 'react-hook-form'

import Image from 'next/image'
import Link from 'next/link'

import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import * as z from 'zod'

import {
  Button,
  Card,
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/atoms'
import { LupaPasswordFormSchema } from '@/lib/schema/zod/auth'

export const LupaPasswordTemplate = () => {
  const form = useForm<z.infer<typeof LupaPasswordFormSchema>>({
    resolver: zodResolver(LupaPasswordFormSchema),
    defaultValues: {
      email: '',
      captcha: '',
    },
  })

  const onSubmit = (data: z.infer<typeof LupaPasswordFormSchema>) => {
    console.log(data)
  }
  return (
    <div className="flex justify-center items-center h-full">
      <Card className="bg-bg-primary shadow-md rounded-[10px] border border-border-primary p-11 w-fit min-w-120">
        <div className="flex flex-col items-center w-full space-y-4">
          <Image src="/images/pln-logo-signup.png" alt="logo-pln" width={100} height={10} />
          <h1 className="text-xl">Lupa Password</h1>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full flex flex-col gap-4">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel htmlFor="form-email" className="text-xs">
                    Email/Username
                  </FieldLabel>
                  <InputGroup className="bg-bg-tertiary! border border-border-primary">
                    <InputGroupInput
                      {...field}
                      id="form-email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Masukkan email"
                      autoComplete="off"
                      className="text-xs"
                    />
                    <InputGroupAddon>
                      <Mail color="var(--color-text-tertiary)" />
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError className="text-xs" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="captcha"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field className="w-full">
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
            <div className="w-full grid grid-cols-2 gap-4">
              <Button
                type="submit"
                className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-600 transition"
              >
                Submit
              </Button>
              <Link href="/login">
                <Button variant="secondary" className="w-full">
                  Kembali ke Login
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
