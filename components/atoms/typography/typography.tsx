import * as React from 'react'

import { Slot } from '@radix-ui/react-slot'

import { cn } from '@/lib'

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'p'
  | 'blockquote'
  | 'list'
  | 'inlineCode'
  | 'lead'
  | 'largeText'
  | 'smallText'
  | 'muted'

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant
  asChild?: boolean
}

const variantClasses: Record<TypographyVariant, string> = {
  h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
  h2: 'scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0',
  h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
  h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
  p: 'leading-7',
  blockquote: 'mt-6 border-l-2 pl-6 italic',
  list: 'my-6 ml-6 list-disc [&>li]:mt-2',
  inlineCode:
    'relative rounded bg-muted-background px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
  lead: 'text-xl text-text-muted',
  largeText: 'text-lg font-semibold',
  smallText: 'text-sm font-medium leading-none',
  muted: 'text-sm text-text-muted',
}

const defaultElement: Record<TypographyVariant, React.ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  p: 'p',
  blockquote: 'blockquote',
  list: 'ul',
  inlineCode: 'code',
  lead: 'p',
  largeText: 'p',
  smallText: 'small',
  muted: 'p',
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = 'p', asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : defaultElement[variant]

    return <Comp className={cn(variantClasses[variant], className)} ref={ref} {...props} />
  },
)
Typography.displayName = 'Typography'

export { Typography }
