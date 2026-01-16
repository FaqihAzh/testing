export interface Soal {
  id: string
  number: number
  question: string
  module: string
  description_1?: string | null
  description_2?: string | null
  description_3?: string | null
  value?: string
  spln_type: string
}

export interface SoalFormData {
  number: number
  question: string
  module: string
  description_1?: string | null
  description_2?: string | null
  description_3?: string | null
  value?: string
  spln_type: string
}
