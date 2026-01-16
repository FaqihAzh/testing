'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { Button, Typography } from '@/components/atoms'

export function GeneralError({ reset }: { reset: () => void }) {
  const router = useRouter()

  return (
    <div className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <Image
          src="/images/500-illustrations.png"
          alt="404 Not Found"
          width={400}
          height={250}
          className="mb-4"
        />
        <Typography className="font-medium">Oops! Something went wrong {`:')`}</Typography>
        <Typography variant="p" className="text-center text-text-muted">
          We apologize for the inconvenience. <br /> Please try again later and have a nice day.
        </Typography>
        <div className="mt-6 flex gap-4">
          <Button variant="secondary" onClick={reset}>
            Refresh
          </Button>
          <Button onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
        </div>
      </div>
    </div>
  )
}
