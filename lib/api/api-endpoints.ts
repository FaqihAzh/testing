// API Endpoints Configuration
export const API_ENDPOINTS = {
  // Authentication
  // AUTH: {
  //     LOGIN: '/auth/login',
  //     LOGOUT: '/auth/logout',
  // },

  // Master Data
  MASTER: {
    RISK_CATEGORY: {
      BASE: '/master/risk-category',
      BY_ID: (id: string) => `/master/risk-category/${id}`,
      UPDATE: (id: string) => `/master/risk-category/update/${id}`,
      DELETE: (id: string) => `/master/risk-category/delete/${id}`,
    },
  },
} as const
