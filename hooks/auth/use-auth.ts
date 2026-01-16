// import { useMutation, UseMutationOptions } from '@tanstack/react-query'
// import { AxiosError } from 'axios'

// import { authService } from '@/services'
// import { ApiError } from '@/types/api'
// import { LoginRequest, LoginResponse } from '@/types/auth'

// export const useLogin = (
//     options?: UseMutationOptions<LoginResponse, AxiosError<ApiError>, LoginRequest>
// ) => {
//     return useMutation<LoginResponse, AxiosError<ApiError>, LoginRequest>({
//         mutationFn: authService.login,
//         ...options,
//     })
// }

// export const useLogout = (options?: UseMutationOptions<void, AxiosError<ApiError>, void>) => {
//     return useMutation<void, AxiosError<ApiError>, void>({
//         mutationFn: authService.logout,
//         ...options,
//     })
// }
