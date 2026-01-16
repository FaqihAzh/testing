import Link from 'next/link'

import { CircleQuestionMark } from 'lucide-react'

import { Separator } from '@/components/atoms'
import { Button } from '@/components/atoms'

type Props = {
  isLoginPage: boolean
}

export const AuthFooter = (props: Props) => {
  return (
    <>
      <div className="flex items-center justify-between w-full gap-3">
        <Separator className="bg-border-primary flex-1" />
        <p className="text-xs text-text-tertiary">atau</p>
        <Separator className="bg-border-primary flex-1" />
      </div>
      <div className="flex w-full h-5 justify-center items-center gap-x-8">
        <Link href={props.isLoginPage ? '/signup' : '/login'}>
          <Button
            type="button"
            variant="ghost"
            className="text-text-secondary text-xs size-fit mr-0"
          >
            {props.isLoginPage ? 'Signup' : 'Login'}
          </Button>
        </Link>
        <Separator className="bg-border-primary" orientation="vertical" />
        <Link href="/faq">
          <Button
            type="button"
            variant="ghost"
            className="text-text-secondary flex items-center gap-1 text-xs size-fit"
          >
            <CircleQuestionMark size={14} />
            FAQ
          </Button>
        </Link>
      </div>
    </>
  )
}
