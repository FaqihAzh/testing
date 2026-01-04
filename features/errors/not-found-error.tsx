'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { Button, Typography } from '@/components/atoms'

export function NotFoundError() {
  const router = useRouter()

  return (
    <div className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <Image
          src="/images/404-illustrations.png"
          alt="404 Not Found"
          width={400}
          height={250}
          className="mb-4"
        />
        <Typography className="font-medium">Oops! Page Not Found!</Typography>
        <Typography variant="p" className="text-center text-text-muted">
          It seems like the page you`re looking for <br />
          does not exist or might have been removed.
        </Typography>
        <div className="mt-6 flex gap-4">
          <Button onClick={() => router.push('/dashboard')}>Back to Dasboard</Button>
        </div>
      </div>
    </div>
  )
}
