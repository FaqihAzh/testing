export interface Question {
  id: string
  text: string
  options?: number[]
}

export interface Section {
  id: string
  title: string
  subtitle: string
  questions: Question[]
}

export const HSE_PLAN_SECTIONS: Section[] = [
  {
    id: 'A',
    title: 'A. Leadership & Management Commitment',
    subtitle: 'Kelengkapan dokumen administrasi perusahaan',
    questions: [
      { id: 'A.1', text: 'Apakah perusahaan memiliki sertifikat SIUP yang masih berlaku?' },
      {
        id: 'A.2',
        text: 'Apakah perusahaan memiliki NPWP dan telah melaporkan SPT Tahunan secara rutin?',
      },
      {
        id: 'A.3',
        text: 'Apakah perusahaan memiliki struktur organisasi yang jelas dan terdokumentasi?',
      },
      {
        id: 'A.4',
        text: 'Apakah perusahaan memiliki izin usaha konstruksi dari lembaga yang berwenang?',
      },
      { id: 'A.5', text: 'Apakah perusahaan memiliki tanda daftar perusahaan (TDP) atau NIB?' },
      {
        id: 'A.6',
        text: 'Apakah perusahaan memiliki akta pendirian dan perubahannya yang telah dilegalisir?',
      },
      {
        id: 'A.7',
        text: 'Apakah perusahaan memiliki laporan keuangan yang telah diaudit dalam 2 tahun terakhir?',
      },
      {
        id: 'A.8',
        text: 'Apakah perusahaan memiliki sertifikat ISO 9001 (Sistem Manajemen Mutu)?',
      },
      {
        id: 'A.9',
        text: 'Apakah perusahaan memiliki surat dukungan bank (bank guarantee) yang masih berlaku?',
      },
    ],
  },
  {
    id: 'B',
    title: 'B. Audit, Assessment and Inspection',
    subtitle: 'Kualifikasi dan kompetensi personil',
    questions: [
      {
        id: 'B.1',
        text: 'Apakah perusahaan memiliki prosedur audit internal K3?',
        options: [0, 2],
      },
      { id: 'B.2', text: 'Apakah dilaksanakan inspeksi rutin peralatan kerja?', options: [0, 2] },
    ],
  },
  {
    id: 'C',
    title: 'C. Penerapan Identifikasi Bahaya, Penilaian dan Pengendalian Risiko',
    subtitle: 'Kualifikasi dan kompetensi personil',
    questions: [
      {
        id: 'C.1',
        text: 'Apakah terdapat prosedur IBPR (Identifikasi Bahaya dan Penilaian Risiko)?',
        options: [0, 2],
      },
    ],
  },
  {
    id: 'D',
    title: 'D. Safety Training and Education',
    subtitle: 'Kualifikasi dan kompetensi personil',
    questions: [
      {
        id: 'D.1',
        text: 'Apakah ada program pelatihan K3 untuk karyawan?',
        options: [0, 2],
      },
    ],
  },
]
