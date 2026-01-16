'use client'

import { useState } from 'react'

import { ArrowLeft, Edit, FileText, Trash2 } from 'lucide-react'

import { Badge, Button, Typography } from '@/components/atoms'
import { InfoBanner } from '@/components/molecules'
import { cn } from '@/lib'
import { Selection } from '@/types/selection'

interface SelectionDetailProps {
  data: Selection
  onEdit: (data: Selection) => void
  onDelete: (id: string) => void
  onBack: () => void
}

const WORK_SCOPE_LABELS: Record<string, string> = {
  sipil: 'Pekerjaan Sipil',
  mekanikal: 'Pekerjaan Mekanikal',
  elektrikal: 'Pekerjaan Elektrikal',
  pembersihan: 'Pekerjaan Pembersihan',
  konstruksi: 'Pekerjaan Konstruksi Jaringan',
}

const DetailItem = ({
  label,
  value,
  children,
}: {
  label: string
  value?: string | number
  children?: React.ReactNode
}) => (
  <div className="space-y-1">
    <Typography
      variant="p"
      className="text-[10px] font-bold text-text-secondary uppercase tracking-wider block"
    >
      {label}
    </Typography>
    {children || (
      <Typography variant="p" className="text-sm font-medium text-text-primary break-words">
        {value || '-'}
      </Typography>
    )}
  </div>
)

export function SelectionDetail({ data, onEdit, onDelete, onBack }: SelectionDetailProps) {
  const [activeTab, setActiveTab] = useState<'data' | 'log'>('data')

  const workScopesFormatted = data.work_scopes
    ?.map((scope) => WORK_SCOPE_LABELS[scope] || scope)
    .join(', ')

  return (
    <div className="space-y-6 ">
      <div className="bg-bg-primary p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <Typography variant="h2" className="font-bold text-text-primary">
            {data.contract_title}
          </Typography>
          <div className="flex items-center gap-2 text-text-secondary">
            <Typography variant="p" className="text-text-secondary font-medium">
              Seleksi Kontrak
            </Typography>
            <Typography variant="p" className="text-text-secondary">
              {' '}
              /{' '}
            </Typography>
            <Typography variant="p" className="text-text-secondary">
              {data.spk_no}
            </Typography>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali
          </Button>
          <Button size="sm" onClick={() => onEdit(data)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={() => onDelete(data.id)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Hapus
          </Button>
        </div>
      </div>
      <div className="px-5 md:px-6 space-y-6">
        <InfoBanner variant="info" title="Status saat ini">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wider uppercase text-primary">
              {data.work_status}
            </span>
          </div>
        </InfoBanner>

        <div className="space-y-4">
          <div className="flex border-b border-border-primary">
            <Button
              variant="unstyled"
              onClick={() => setActiveTab('data')}
              className={cn(
                'px-4 py-2 text-sm font-bold transition-colors border-b-2',
                activeTab === 'data'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary',
              )}
            >
              Data Pekerjaan
            </Button>
            <Button
              variant="unstyled"
              onClick={() => setActiveTab('log')}
              className={cn(
                'px-4 py-2 text-sm font-bold transition-colors border-b-2 ml-4',
                activeTab === 'log'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary',
              )}
            >
              Log
            </Button>
          </div>

          <div className="bg-white rounded-xl border border-border-primary shadow-sm p-8 min-h-[400px]">
            {activeTab === 'data' ? (
              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                  <DetailItem label="Lingkup Pekerjaan" value={workScopesFormatted} />
                  <DetailItem label="Unit Pekerjaan" value={data.work_unit} />

                  <DetailItem label="Judul Pekerjaan" value={data.contract_title} />
                  <DetailItem label="Bidang" value={data.field} />

                  <DetailItem label="Status Pekerjaan" value={data.work_status} />
                  <DetailItem label="Kontraktor" value={data.contractor} />

                  <DetailItem label="Tanggal Mulai" value={data.start_date} />
                  <DetailItem label="Tanggal Akhir" value={data.end_date} />

                  <DetailItem label="KATEGORI RISIKO">
                    <Badge
                      variant="extreme"
                      className="bg-blue-50 text-blue-600 border-blue-100 font-bold uppercase rounded-sm px-2 py-0.5"
                    >
                      {data.risk_category}
                    </Badge>
                  </DetailItem>
                </div>

                <div className="pt-10 border-t border-border-secondary grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                  <DetailItem label="Direksi Pekerjaan" value={data.work_director} />
                  <DetailItem label="Email Direksi">
                    <Typography
                      variant="p"
                      className="text-sm font-medium text-primary cursor-pointer hover:underline"
                    >
                      {data.director_email}
                    </Typography>
                  </DetailItem>

                  <DetailItem label="Pengawas Pekerjaan" value={data.work_supervisor} />
                  <DetailItem label="Pengawas K3" value={data.h3_supervisor} />
                  <DetailItem label="K3L" value={data.k3l} />
                </div>

                <div className="pt-10 border-t border-border-secondary grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                  <DetailItem label="No. SPK" value={data.spk_no} />
                  <DetailItem label="No. Amandemen" value={data.contract_amendment_no || '-'} />
                  <DetailItem label="Status SWA" value={data.swa === 1 ? 'YES' : 'NO'} />
                </div>

                <div className="pt-10 border-t border-border-secondary grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
                  <DetailItem label="Lokasi Pekerjaan" value={data.work_location} />
                  <DetailItem
                    label="Total Hari"
                    value={data.total_days ? `${data.total_days} Hari` : '-'}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="p-4 rounded-full bg-gray-50 border border-border-primary">
                  <FileText className="h-10 w-10 text-text-secondary opacity-20" />
                </div>
                <div className="space-y-1">
                  <Typography variant="h4" className="text-base font-bold text-text-primary">
                    Belum ada log aktivitas
                  </Typography>
                  <Typography variant="p" className="text-sm text-text-secondary">
                    Log aktivitas akan ditampilkan di sini
                  </Typography>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pb-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={onBack}
            className="bg-white border-border-primary text-text-primary rounded-md px-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Kembali
          </Button>
        </div>
      </div>
    </div>
  )
}
