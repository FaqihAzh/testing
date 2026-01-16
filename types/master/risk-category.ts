import { PaginationMeta } from './api'

export interface RiskCategory {
  id: string
  min_value: number
  max_value: number
  description: string
  created_at?: string
  updated_at?: string
}

export interface RiskCategoryFormData {
  min_value: number
  max_value: number
  description: string
}

export interface RiskCategoryResponse {
  item: RiskCategory[]
  pagination: PaginationMeta
}

export interface RiskCategoryParams {
  page?: number
  size?: number
  search?: string
}

export interface BaseResponse<T> {
  code: string
  message: string
  data: T
}
