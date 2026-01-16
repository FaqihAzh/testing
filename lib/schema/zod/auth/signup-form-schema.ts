import * as z from 'zod'

export const SignupFormSchema = z
  .object({
    nomorNpwp: z.string().min(1, 'Nomor NPWP is required'),
    namaPerusahaan: z.string().min(1, 'Nama Perusahaan is required'),
    statusPerusahaan: z.enum(['kantor_cabang', 'kantor_induk']),
    perusahaanInduk: z.string().optional(),
    namaDirektur: z.string().min(1, 'Nama Direktur is required'),
    alamatPerusahaan: z.string().min(1, 'Alamat Perusahaan is required'),
    kodePos: z.string().min(1, 'Kode Pos is required'),
    telepon: z.string().min(1, 'Telepon is required'),
    alamatEmailPerusahaan: z.email('Invalid email address'),
    unitPendaftaran: z.string().min(1, 'Unit Pendaftaran CSMS is required'),
    subUnitPendaftaran: z.string().min(1, 'Sub Unit Pendaftaran CSMS is required'),
    kategoriProses: z.string().min(1, 'Kategori Proses is required'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    captcha: z.string().min(1, 'Captcha is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
