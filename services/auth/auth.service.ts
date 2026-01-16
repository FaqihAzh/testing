// import { http } from '@/lib/api/http'
// import { API_ENDPOINTS } from '@/lib/api/api-endpoints'
// import { ApiResponse } from '@/types/api'
// import { LoginRequest, LoginResponse } from '@/types/auth'

// export const authService = {
//     login: async (credentials: LoginRequest): Promise<LoginResponse> => {
//         const response = await http.post<ApiResponse<LoginResponse>>(
//             API_ENDPOINTS.AUTH.LOGIN,
//             credentials
//         )
//         return response.data.data
//     },

//     logout: async (): Promise<void> => {
//         await http.post(API_ENDPOINTS.AUTH.LOGOUT)
//     },
// }
