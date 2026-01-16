export interface Job {
  id: string
  name: string
  level: 1 | 2 | 3 | 4
  sub?: 2 | 3
  riskCategory?: string
  riskLevel?: string
  children?: Job[]
}

export interface JobFormData {
  name: string
}

export interface JobSubFormData {
  name: string
  sub: 2 | 3
  riskCategory?: string
  parentLevel?: 1 | 2 | 3 | 4
}
