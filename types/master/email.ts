export interface Email {
  id: string
  type: string
  body: string
  is_active: boolean
}

export interface EmailFormData {
  type: string
  body: string
  is_active: boolean
}
