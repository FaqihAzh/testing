import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { queryKey } from '@/lib/constants/query-key'
import { riskCategoryService } from '@/services/risk-category'
import { RiskCategory, RiskCategoryParams } from '@/types/master/risk-category'

export const useGetRiskCategories = (params?: RiskCategoryParams) => {
  return useQuery({
    queryKey: [queryKey.risk_category.get_all, params],
    queryFn: () => riskCategoryService.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export const useGetRiskCategory = (id: string) => {
  return useQuery({
    queryKey: [queryKey.risk_category.get_by_id, id],
    queryFn: () => riskCategoryService.getById(id),
    enabled: !!id,
  })
}

export const useCreateRiskCategory = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: riskCategoryService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey.risk_category.get_all] })
    },
  })
}

export const useUpdateRiskCategory = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<RiskCategory> }) =>
      riskCategoryService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [queryKey.risk_category.get_all] })
      queryClient.invalidateQueries({ queryKey: [queryKey.risk_category.get_by_id, variables.id] })
    },
  })
}

export const useDeleteRiskCategory = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: riskCategoryService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey.risk_category.get_all] })
    },
  })
}
