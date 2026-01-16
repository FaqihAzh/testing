import { API_ENDPOINTS } from '@/lib/api/api-endpoints'
import { http } from '@/lib/api/http'
import {
  BaseResponse,
  RiskCategory,
  RiskCategoryParams,
  RiskCategoryResponse,
} from '@/types/master/risk-category'

export const riskCategoryService = {
  getAll: async (params?: RiskCategoryParams) => {
    const response = await http.get<BaseResponse<RiskCategoryResponse>>(
      API_ENDPOINTS.MASTER.RISK_CATEGORY.BASE,
      { params },
    )
    return response.data
  },

  getById: async (id: string) => {
    const response = await http.get<BaseResponse<RiskCategory>>(
      API_ENDPOINTS.MASTER.RISK_CATEGORY.BY_ID(id),
    )
    return response.data
  },

  create: async (data: Omit<RiskCategory, 'id' | 'created_at' | 'updated_at'>) => {
    const response = await http.post<BaseResponse<RiskCategory>>(
      API_ENDPOINTS.MASTER.RISK_CATEGORY.BASE,
      data,
    )
    return response.data
  },

  update: async (id: string, data: Partial<RiskCategory>) => {
    const response = await http.post<BaseResponse<RiskCategory>>(
      API_ENDPOINTS.MASTER.RISK_CATEGORY.UPDATE(id),
      data,
    )
    return response.data
  },

  delete: async (id: string) => {
    const response = await http.post<BaseResponse<null>>(
      API_ENDPOINTS.MASTER.RISK_CATEGORY.DELETE(id),
    )
    return response.data
  },
}
