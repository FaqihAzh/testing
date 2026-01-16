export type FinishedJobsStatus = 'SELESAI_DAN_DITUTUP'

export type FinishedJobsRisk =
  | 'Risiko Moderat'
  | 'Risiko Tinggi'
  | 'Risiko Sangat Tinggi'
  | 'Risiko Ekstrim'
  | 'Risiko Rendah'

export interface FinishedJobs {
  id: string
  noSpk: string
  contractorName: string
  title: string
  unit: string
  status: FinishedJobsStatus
  startDate: string
  endDate: string
  riskLevel: FinishedJobsRisk
}
