'use client'

import { useEffect } from 'react'

import { GeneralError } from '@/components/templates/errors'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return <GeneralError reset={reset} />
}
