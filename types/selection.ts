import { z } from 'zod'

export const selectionSchema = z.object({
  work_scopes: z.array(z.string()).min(1, 'Lingkup pekerjaan wajib dipilih'),
  contract_title: z.string().min(1, 'Judul kontrak wajib diisi'),
  field: z.string().min(1, 'Bidang wajib dipilih'),
  work_unit: z.string().min(1, 'Unit pekerjaan wajib dipilih'),
  risk_category: z.string().min(1, 'Kategori risiko wajib diisi'),
  contractor: z.string().min(1, 'Kontraktor wajib dipilih'),
  work_director: z.string().min(1, 'Direksi pekerjaan wajib dipilih'),
  work_supervisor: z.string().min(1, 'Pengawas pekerjaan wajib dipilih'),
  h3_supervisor: z.string().min(1, 'Pengawas K3 wajib dipilih'),
  k3l: z.string().min(1, 'K3L wajib dipilih'),
  director_email: z.string().email('Format email tidak valid').or(z.literal('')),
  spk_no: z.string().min(1, 'No SPK wajib diisi'),
  contract_amendment_no: z.string().optional(),
  work_location: z.string().min(1, 'Lokasi pekerjaan wajib diisi'),
  start_date: z.string().min(1, 'Tanggal mulai wajib diisi'),
  end_date: z.string().min(1, 'Tanggal akhir wajib diisi'),
  total_days: z.number().min(1, 'Total hari wajib diisi'),
})

export type SelectionFormData = z.infer<typeof selectionSchema>

export interface Selection {
  id: string
  spk_no: string
  contractor: string
  contract_title: string
  work_unit: string
  work_status: string
  start_date: string
  end_date: string
  swa: number // 1 or 0
  risk_category: string
  work_scopes: string[]
  field: string
  work_director: string
  work_supervisor: string
  h3_supervisor: string
  k3l: string
  director_email: string
  work_location: string
  total_days: number
  contract_amendment_no?: string
}

export interface SelectionLog {
  id: string
  date: string
  user: string
  action: string
  notes?: string
}
