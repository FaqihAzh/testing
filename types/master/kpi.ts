export interface Kpi {
  id: string
  criteria: string
  indicator: string
  sequence: number
  max_score?: number | null
  piece?: string | null
  polarity?: number | null
  parent_id: string
  spln_type: string
}

export interface KpiFormData {
  criteria: string
  indicator: string
  sequence: number
  max_score?: number | null
  piece?: string | null
  polarity?: number | null
  parent_id: string
  spln_type: string
  notes?: string
}
