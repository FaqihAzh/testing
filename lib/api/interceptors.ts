import type { AxiosError } from 'axios'

import { http, normalizeApiError } from '@/lib'

export const setupInterceptors = () => {
  http.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const normalized = normalizeApiError(error)

      if (normalized.status === 401) {
        if (typeof window !== 'undefined') {
          window.location.href = '/sign-in'
        }
      }

      return Promise.reject(normalized)
    },
  )
}
