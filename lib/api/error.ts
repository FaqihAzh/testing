/* eslint-disable @typescript-eslint/no-explicit-any */
import type { AxiosError } from 'axios'

export type ApiError = {
  status: number
  message?: string
  code?: string | number | null
}

export function normalizeApiError(error: AxiosError): ApiError {
  const errorData = error.response?.data as Record<string, any> | undefined

  return {
    status: error.response?.status ?? 0,
    message: errorData?.message ?? error.message ?? 'Unknown error',
    code: errorData?.code ?? null,
  }
}
