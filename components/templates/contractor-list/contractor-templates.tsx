'use client'

import { useState } from 'react'

import { Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import { ContractorForm, ContractorTable } from '@/components/organisms/contractor-list'
import { Contractor } from '@/types/contractor'

const MOCK_DATA: Contractor[] = [
  {
    id: '1',
    company_name: 'PT NIAGA BUANA ABADI',
    npwp: '315657676034000',
    email: 'deasy@ptnba.co.id',
    director_name: 'DESI LIE',
    phone: '02129725297',
    unit: 'Unit Induk Distribusi (UID) Jakarta Raya',
    status: 'PENDAFTARAN',
    tdp_no: '12345',
    siujk_no: '67890',
    siup_no: '11223',
    pkp_no: '44556',
    akta_pendirian_no: '77889',
    province: 'DKI Jakarta',
    website: 'https://ptnba.co.id',
    address: 'Jl. Jendral Sudirman No. 1',
    process_category: 'Pembangkitan',
    postal_code: '12345',
    mobile_phone: '08123456789',
    fax: '02129725298',
    company_status: 'Kantor Induk',
    coordinate: '-6.200000, 106.816666',
    city: 'Jakarta Pusat',
  },
  {
    id: '2',
    company_name: 'SEKRETARIAT UPDL PADANG #1',
    npwp: '',
    email: 'updl.padang.sekre1@pln.co.id',
    director_name: '',
    phone: '',
    unit: '',
    status: 'PROGRESS SELF ASSESSMENT',
    tdp_no: '',
    siujk_no: '',
    siup_no: '',
    pkp_no: '',
    akta_pendirian_no: '',
    province: 'Sumatera Barat',
    website: '',
    address: 'Padang',
    process_category: 'Pembangkitan',
    postal_code: '',
    mobile_phone: '',
    fax: '',
    company_status: 'Kantor Induk',
    coordinate: '',
    city: 'Padang',
  },
  {
    id: '3',
    company_name: 'PT CAHAYA KEMILAU ANDALAS',
    npwp: '805751591205000',
    email: 'cahayakemilauandalas@gmail.com',
    director_name: 'OKTOA MEDIUS MARZA',
    phone: '085263850105',
    unit: 'Unit Pelaksana Pelayanan Pelanggan (UP3) Padang',
    status: 'TERBIT SERTIFIKAT',
    tdp_no: '99887',
    siujk_no: '66554',
    siup_no: '33221',
    pkp_no: '00998',
    akta_pendirian_no: '77665',
    province: 'Sumatera Barat',
    website: '',
    address: 'Padang',
    process_category: 'Pembangkitan',
    postal_code: '54321',
    mobile_phone: '085263850105',
    fax: '',
    company_status: 'Kantor Induk',
    coordinate: '-0.947, 100.37',
    city: 'Padang',
  },
]

type ViewMode = 'list' | 'edit' | 'detail'

export function ContractorListTemplates() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [selectedContractor, setSelectedContractor] = useState<Contractor | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [selectedUnit, setSelectedUnit] = useState<string[]>([])
  const [selectedStatus, setSelectedStatus] = useState<string[]>([])
  const [search, setSearch] = useState('')

  const selectedCount = Object.keys(rowSelection).length

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)

  const handleConfirmBulkDelete = () => {
    console.log('Deleting selected IDs:', Object.keys(rowSelection))
    setRowSelection({})
    setShowBulkDeleteModal(false)
  }

  const handleEdit = (item: Contractor) => {
    setSelectedContractor(item)
    setViewMode('edit')
  }

  const handleDetail = (item: Contractor) => {
    setSelectedContractor(item)
    setViewMode('detail')
  }

  const handleDelete = (id: string) => {
    console.log('Delete contractor ID:', id)
    // Implement delete logic
  }

  const handleResendEmail = (id: string) => {
    console.log('Resend email to contractor ID:', id)
    // Implement resend email logic
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSave = (data: any) => {
    console.log('Saved contractor data:', data)
    setViewMode('list')
    setSelectedContractor(null)
  }

  const handleCancel = () => {
    setViewMode('list')
    setSelectedContractor(null)
  }

  if (viewMode === 'edit' || viewMode === 'detail') {
    return (
      <div className="ml-1 lg:ml-3 mt-1 lg:mt-2">
        <ContractorForm
          initialData={selectedContractor}
          onSave={handleSave}
          onCancel={handleCancel}
          isDetail={viewMode === 'detail'}
        />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Daftar Kontraktor"
          description="Daftar data kontraktor dan pantau perkembangan pendaftaran."
          actions={
            <>
              {selectedCount > 0 && (
                <Button
                  variant="destructive"
                  className="w-full md:max-w-32 animate-in fade-in zoom-in duration-200"
                  leftIcon={<Trash2 className="h-4 w-4" />}
                  onClick={() => setShowBulkDeleteModal(true)}
                >
                  <span>Hapus</span>
                  <span className="ml-1">({selectedCount})</span>
                </Button>
              )}
            </>
          }
        />

        <div className="px-5 md:px-6 md:pt-2 space-y-4">
          <div className="w-full">
            <div className="bg-white p-4 rounded-md border-t-4 space-y-3 border-primary shadow-sm">
              <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
                <div className="w-full lg:w-2/5">
                  <Input
                    leftIcon={
                      <div className="bg-primary-foreground p-2 rounded-sm">
                        <Search className="size-4 text-primary" />
                      </div>
                    }
                    placeholder="Search contractor..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex w-full flex-col md:flex-row gap-4">
                    <SelectBox
                      title="Unit"
                      options={[]}
                      selectedValues={[]}
                      onChange={setSelectedUnit}
                      className="md:min-w-[180px]"
                    />
                    <SelectBox
                      title="Status"
                      options={[]}
                      selectedValues={[]}
                      onChange={setSelectedStatus}
                      className="md:min-w-[180px]"
                    />
                  </div>
                  <Button
                    className="gap-3 transition"
                    disabled={selectedUnit.length === 0 && selectedStatus.length === 0}
                  >
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <ContractorTable
              data={MOCK_DATA}
              pagination={{
                currentPage: 0,
                totalPage: 1,
                size: 10,
                totalData: MOCK_DATA.length,
              }}
              onPageChange={(page) => console.log('Fetch page:', page)}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDetail={handleDetail}
              onResendEmail={handleResendEmail}
            />
          </div>
        </div>
      </div>

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        onConfirm={handleConfirmBulkDelete}
        title="Hapus Kontraktor Terpilih"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} kontraktor terpilih? Data yang dihapus tidak dapat dikembalikan.`}
        confirmText="Hapus"
        cancelText="Batal"
        variant="destructive"
      />
    </div>
  )
}
