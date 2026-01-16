export interface Faq {
  id: string
  sequence: string
  question: string
  answer: string
  is_show: boolean
}

export interface FaqFormData {
  sequence: number
  question: string
  answer: string
  is_show: boolean
}
