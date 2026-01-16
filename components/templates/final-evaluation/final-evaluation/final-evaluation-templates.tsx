'use client'

import { useState } from 'react'

import { ChevronDown, ChevronUp, Filter, Search } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { PageHeader, SelectBox } from '@/components/molecules'
import { FinalEvaluationTable } from '@/components/organisms/final-evaluation'
import { FinalEvaluation } from '@/types/final-evaluation'

const MOCK_DATA: FinalEvaluation[] = [
  {
    id: '1',
    noSpk: '0657843212345678890',
    contractorName: 'PT Testing',
    title: 'Pasang Stravol Baru',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'PERLU_FINAL_EVALUATION',
    statusDescription: 'Tahap akhir - tidak dapat diubah',
    startDate: '2025-01-15',
    endDate: '2025-01-31',
    riskLevel: 'Risiko Moderat',
  },
  {
    id: '2',
    noSpk: '12345678912345678890',
    contractorName: 'PT MAKARYA DAYA GUNA',
    title: 'Instrument Control Testing',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'PERLU_FINAL_EVALUATION',
    statusDescription: 'Tahap akhir - tidak dapat diubah',
    startDate: '2025-01-05',
    endDate: '2025-02-02',
    riskLevel: 'Risiko Moderat',
  },
  {
    id: '3',
    noSpk: '1211 PJADAN 01 02/F040000002/2024',
    contractorName: 'PT ANTKASARU PUTRA PERTAMA',
    title: 'Gabungan Pengadaan Pelaksanaan Pemel',
    unit: 'Unit Pelaksana Pelayanan Pelanggan',
    status: 'FINAL_EVALUATION_SELESAI',
    statusDescription: 'Evaluasi final telah selesai',
    startDate: '2024-12-01',
    endDate: '2025-11-30',
    riskLevel: 'Risiko Ekstrim',
  },
  {
    id: '4',
    noSpk: '0808 PJADAN 01 03/F120700002/2025',
    contractorName: 'PT SINAR CANDRAMUYO ABADI',
    title: 'PEKERJAAN UPRATING JTM LOKASI BAB',
    unit: 'Unit Pelaksana Pelayanan Pelanggan',
    status: 'MENUNGGU_VALIDASI_AKHIR',
    statusDescription: 'Dokumen dalam proses validasi final',
    startDate: '2025-06-16',
    endDate: '2025-09-15',
    riskLevel: 'Risiko Sangat Tinggi',
  },
  {
    id: '5',
    noSpk: '0103 PJADAN 01 02/F060700002/2025',
    contractorName: 'PT FAMIRI PUTRA UTAMA',
    title: 'PEKERJAAN INSTALASI GARDU TAHUN 2',
    unit: 'Unit Pelaksana Pelayanan Pelanggan',
    status: 'MENUNGGU_VALIDASI_AKHIR',
    statusDescription: 'Dokumen dalam proses validasi final',
    startDate: '2025-10-17',
    endDate: '2025-12-31',
    riskLevel: 'Risiko Tinggi',
  },
]

export const FinalEvaluationTemplates = () => {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(false)
  const [rowSelection, setRowSelection] = useState({})

  const handleEdit = (data: FinalEvaluation) => {
    console.log('Edit', data)
  }

  const handleDelete = (id: string) => {
    console.log('Delete', id)
  }

  const handleDetail = (data: FinalEvaluation) => {
    console.log('Detail', data)
  }

  return (
    <div className="w-full flex flex-col space-y-4">
      <PageHeader
        title="Realisasi KPI dan Final Evaluasi"
        description="Tahap akhir evaluasi kinerja kontraktor – tidak dapat diubah setelah disimpan"
      />

      <div className="px-5 md:px-6 md:pt-2 space-y-4">
        <div className="bg-bg-primary p-4 rounded-md border-t-4 border-primary shadow-sm space-y-3">
          <div className="flex justify-between gap-2">
            <div className="w-full md:w-2/5">
              <Input
                leftIcon={
                  <div className="bg-primary-foreground p-2 rounded-sm">
                    <Search className="size-4 text-primary" />
                  </div>
                }
                placeholder="Cari No Kontrak / Judul..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Button
              className="gap-2"
              onClick={() => setFilters(!filters)}
              rightIcon={
                filters ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />
              }
            >
              <Filter className="size-4" />
              Filter
            </Button>
          </div>

          {filters && (
            <div className="pt-4 border-t border-border-primary grid grid-cols-1 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <SelectBox title="Unit Kerja" options={[]} selectedValues={[]} onChange={() => {}} />
              <SelectBox title="Kontraktor" options={[]} selectedValues={[]} onChange={() => {}} />
              <SelectBox title="Resiko" options={[]} selectedValues={[]} onChange={() => {}} />
              <SelectBox
                title="Status Pekerjaan"
                options={[]}
                selectedValues={[]}
                onChange={() => {}}
              />
            </div>
          )}
        </div>

        <div className="pb-4">
          <FinalEvaluationTable
            data={MOCK_DATA}
            pagination={{
              currentPage: 1,
              totalPage: 1,
              pageSize: 10,
              totalData: MOCK_DATA.length,
            }}
            onPageChange={() => {}}
            rowSelection={rowSelection}
            onRowSelectionChange={setRowSelection}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDetail={handleDetail}
          />
        </div>
      </div>
    </div>
  )
}
