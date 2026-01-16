export type FinalEvaluationStatus =
  | 'PERLU_FINAL_EVALUATION'
  | 'MENUNGGU_VALIDASI_AKHIR'
  | 'FINAL_EVALUATION_SELESAI'

export type FinalEvaluationRisk =
  | 'Risiko Moderat'
  | 'Risiko Tinggi'
  | 'Risiko Sangat Tinggi'
  | 'Risiko Ekstrim'
  | 'Risiko Rendah'

export interface FinalEvaluation {
  id: string
  noSpk: string
  contractorName: string
  title: string
  unit: string
  status: FinalEvaluationStatus
  statusDescription: string
  startDate: string
  endDate: string
  riskLevel: FinalEvaluationRisk
}
