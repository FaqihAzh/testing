'use client'

import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Lock, LogIn, Shield, User } from 'lucide-react'
import * as z from 'zod'

import {
  Button,
  Card,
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
import { AuthFooter, AuthHeader } from '@/components/organisms/auth/right-container'
import { LoginFormSchema } from '@/lib/schema/zod/auth'

export const LoginTemplate = () => {
  const pathname = usePathname()
  const isLoginPage = pathname === '/login'
  const [toggleShow, setToggleShow] = useState(false)
  const form = useForm<z.infer<typeof LoginFormSchema>>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      username: '',
      password: '',
      captcha: '',
    },
  })

  function onSubmit(data: z.infer<typeof LoginFormSchema>) {
    console.log(data)
  }
  return (
    <div className="flex justify-center items-center h-full">
      <Card className="bg-bg-primary shadow-md rounded-[10px] border border-border-primary p-11 w-fit min-w-120">
        <div className="flex flex-col items-center w-full space-y-4">
          <AuthHeader isLoginPage={isLoginPage} />
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-4">
            {/*  */}
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="w-full">
                  <FieldLabel htmlFor="form-username" className="text-xs">
                    Username
                  </FieldLabel>
                  <InputGroup className="bg-bg-tertiary! border border-border-primary">
                    <InputGroupInput
                      {...field}
                      id="form-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="Masukkan username"
                      autoComplete="off"
                      className="text-xs"
                    />
                    <InputGroupAddon>
                      <User color="var(--color-text-tertiary)" />
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError className="text-xs" errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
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
                      type={toggleShow ? 'text' : 'password'}
                      className="text-xs"
                    />
                    <InputGroupAddon>
                      <Lock color="var(--color-text-tertiary)" />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        aria-label="toggle-show"
                        title={toggleShow ? 'Hide' : 'Show'}
                        size="icon-sm"
                        onClick={() => setToggleShow(!toggleShow)}
                      >
                        {toggleShow ? (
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
                      <InputGroup className="bg-bg-tertiary! border border-border-primary">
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
            <div className="w-full flex justify-end">
              <Link href="/lupa-password" className="text-xs text-end text-text-link font-medium">
                Lupa Password?
              </Link>
            </div>
            <div className="flex flex-col w-full gap-3">
              <Button className="flex gap-1 text-xs bg-action-primary h-fit" type="submit">
                <LogIn size={16} />
                Login
              </Button>
              <Button
                className="flex gap-1 text-xs bg-bg-secondary hover:bg-border-primary border border-border-primary h-fit"
                variant="secondary"
              >
                <Shield size={16} />
                SSO PLN
              </Button>
            </div>
          </form>
          <AuthFooter isLoginPage={isLoginPage} />
        </div>
      </Card>
    </div>
  )
}
