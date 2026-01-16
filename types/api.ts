export interface PaginationParams {
  page: number
  size: number
  sortBy?: string
  order?: 'asc' | 'desc'
}

export interface PaginationMeta {
  page: number
  size: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export interface ApiResponse<T> {
  message?: string
  data: {
    item: T[]
    pagination: PaginationMeta
  }
}

export interface ApiError {
  message: string
  code?: string
  errors?: Record<string, string[]>
}
