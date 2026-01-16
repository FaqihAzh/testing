'use client'

import { useState } from 'react'

import { ChevronDown, ChevronUp, Filter, Search } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { PageHeader, SelectBox } from '@/components/molecules'
import { FinishedJobsTable } from '@/components/organisms/final-evaluation'
import { FinishedJobs } from '@/types/finished-jobs'

const MOCK_DATA: FinishedJobs[] = [
  {
    id: '1',
    noSpk: '0002133212',
    contractorName: 'Palapa II',
    title: 'Maintenance SUTT 150 KV dari vektor Palapa II',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-01-01',
    endDate: '2025-05-31',
    riskLevel: 'Risiko Tinggi',
  },
  {
    id: '2',
    noSpk: '0120609726T2025',
    contractorName: 'Golite 13',
    title: 'Penggawasan Instrument dan Control Area 2',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-01-01',
    endDate: '2025-05-31',
    riskLevel: 'Risiko Moderat',
  },
  {
    id: '3',
    noSpk: '9123192310',
    contractorName: 'Senestar Corp',
    title: 'Penggawasan Instrument dan Control Area I (KID) Jawa Barat',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-01-01',
    endDate: '2025-05-31',
    riskLevel: 'Risiko Tinggi',
  },
  {
    id: '4',
    noSpk: '11111111',
    contractorName: 'PT GIRIBAN GAWUL AMA MANDENS',
    title: 'kontrak reengginering CSMS 2026',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-12-01',
    endDate: '2026-07-31',
    riskLevel: 'Risiko Ekstrim',
  },
  {
    id: '5',
    noSpk: '11111',
    contractorName: 'PT GIRIBAN GAWUL AMA MANDENS',
    title: 'kontrak reengginering CSMS',
    unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-12-01',
    endDate: '2027-05-15',
    riskLevel: 'Risiko Ekstrim',
  },
  {
    id: '6',
    noSpk: '0130 SPKDAN 01 03/F5012140002/2025',
    contractorName: 'PT. BLITRA MULIA PARITURA',
    title: 'PENGGANTIAN KINI METER PERBUDUK 1 FASA ULP JAYAPURA',
    unit: 'Unit Pelaksana Pelayanan Pelanggan (UP3) Semarang',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-10-17',
    endDate: '2025-12-31',
    riskLevel: 'Risiko Tinggi',
  },
  {
    id: '7',
    noSpk: '0090 SPKDAN 01 02/F5012040002/2025',
    contractorName: 'PT Krawang Longga',
    title: 'PEKERJAAN JASA KONSTRUKSI PAKET 1 PEMASANGAN DAN PEMBONGKARA SR OFFSET 3 ZONA 2A',
    unit: 'Unit Pelaksana Pelayanan Pelanggan (UP3) Ciracas',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-08-15',
    endDate: '2025-10-31',
    riskLevel: 'Risiko Tinggi',
  },
  {
    id: '8',
    noSpk: '0009 PJADAN 01 02/F80909000002/2024',
    contractorName: 'PT. TIRGA ADAYA',
    title: 'PENYANBRUNAN SEKAPUT 1 FASA TANPA PERLUKASAN ULP BAMBELAN TAHAP 2 TAHUN 2025',
    unit: 'Unit Pelaksana Pelayanan Pelanggan (UP3) Bataan',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-09-23',
    endDate: '2025-08-21',
    riskLevel: 'Risiko Tinggi',
  },
  {
    id: '9',
    noSpk: '0014 PJADAN 01 02/F80907000002/2025',
    contractorName: 'PT AKBAR',
    title: 'PEKERJAAN PENGADAAN PENGHRALUAN DAN SKTM TAHAP 1 ZONA 3 TAHUN 2025',
    unit: 'Unit Pelaksana Pelayanan Pelanggan (UP3) Ciracas',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-02-28',
    endDate: '2025-05-31',
    riskLevel: 'Risiko Sangat Tinggi',
  },
  {
    id: '10',
    noSpk: '0017 PJADAN 01 02/F8233000002/2025',
    contractorName: 'PT ANNISA TEKNIK',
    title: 'PENGGARTIAN METER TIJI 1 PHASA PAIJA ULP SUWABUMI KOTA TAHAP 2',
    unit: 'Unit Pelaksana Pelayanan Pelanggan (UP3) Sukabumi',
    status: 'SELESAI_DAN_DITUTUP',
    startDate: '2025-10-09',
    endDate: '2025-11-30',
    riskLevel: 'Risiko Tinggi',
  },
]

export const FinishedJobsTemplate = () => {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(false)
  const [rowSelection, setRowSelection] = useState({})

  return (
    <div className="w-full flex flex-col space-y-4">
      <PageHeader
        title="Pekerjaan Selesai (ONNN GOING)"
        description="Daftar pekerjaan yang telah selesai dan ditutup"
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
                placeholder="Cari No SPK / Kontraktor / Judul..."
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
          <FinishedJobsTable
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
          />
        </div>
      </div>
    </div>
  )
}
