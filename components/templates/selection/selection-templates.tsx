'use client'

import { useState } from 'react'

import { ChevronDown, ChevronUp, Filter, Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import { SelectionDetail, SelectionForm, SelectionTable } from '@/components/organisms/selection'
import { Selection, SelectionFormData } from '@/types/selection'

const MOCK_DATA: Selection[] = [
  {
    id: '1',
    spk_no: '0045/SPK/DIREKSI-JMS/2026',
    contractor: 'PT GIBRAN GAMALAMA MANDIRI',
    contract_title: 'Testing Implementasi Faqih Dec 15 - 1',
    work_unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    work_status: 'Menunggu HSE Plan',
    start_date: '2025-12-31',
    end_date: '2026-05-31',
    swa: 1,
    risk_category: 'Risiko Ekstrem',
    work_scopes: ['sipil', 'konstruksi'],
    field: 'Distribusi',
    work_director: 'Ahmad Yani',
    work_supervisor: 'Doni Tata',
    h3_supervisor: 'Guntur Bumi',
    k3l: 'Jajang Mulyana',
    director_email: 'ahmad.yani@pln.co.id',
    work_location: 'Sawangan, Depok',
    total_days: 152,
    contract_amendment_no: '',
  },
  {
    id: '2',
    spk_no: '0010/SPK/DIREKSI-JMS/2026',
    contractor: 'PT GIBRAN GAMALAMA MANDIRI',
    contract_title: 'Testing Implementasi Faqih Dec 10 - 1',
    work_unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    work_status: 'Menunggu HSE Plan',
    start_date: '2025-12-31',
    end_date: '2026-03-31',
    swa: 1,
    risk_category: 'Risiko Tinggi',
    work_scopes: ['mekanikal'],
    field: 'Distribusi',
    work_director: 'Budi Santoso',
    work_supervisor: 'Eko Prasetyo',
    h3_supervisor: 'Heri Wijaya',
    k3l: 'Kiki Saputri',
    director_email: 'budi.santoso@pln.co.id',
    work_location: 'Bandung, Jawa Barat',
    total_days: 91,
    contract_amendment_no: 'AMD/001/2026',
  },
  {
    id: '3',
    spk_no: '0009/SPK/DIREKSI-JMS/2026',
    contractor: 'PT GIBRAN GAMALAMA MANDIRI',
    contract_title: 'Testing Implementasi Faqih Dec 9 - 1',
    work_unit: 'Unit Induk Distribusi (UID) Jawa Barat',
    work_status: 'Menunggu HSE Plan',
    start_date: '2025-12-31',
    end_date: '2026-04-30',
    swa: 1,
    risk_category: 'Risiko Moderat',
    work_scopes: ['sipil'],
    field: 'Distribusi',
    work_director: 'Cecep Supriatna',
    work_supervisor: 'Fajar Ramadhan',
    h3_supervisor: 'Iwan Fals',
    k3l: 'Lely Anggraeni',
    director_email: 'cecep@pln.co.id',
    work_location: 'Sukabumi, Jawa Barat',
    total_days: 121,
    contract_amendment_no: '',
  },
]

type ViewMode = 'list' | 'add' | 'edit' | 'detail'

export function SelectionTemplates() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [selectedSelection, setSelectedSelection] = useState<Selection | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(false)

  const selectedCount = Object.keys(rowSelection).length

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)

  const handleConfirmBulkDelete = () => {
    console.log('Deleting selected items:', Object.keys(rowSelection))
    setRowSelection({})
    setShowBulkDeleteModal(false)
  }

  const handleAdd = () => {
    setSelectedSelection(null)
    setViewMode('add')
  }

  const handleEdit = (item: Selection) => {
    console.log('Editing item:', item)
    setSelectedSelection(item)
    setViewMode('edit')
  }

  const handleDetail = (item: Selection) => {
    console.log('Detailing item:', item)
    setSelectedSelection(item)
    setViewMode('detail')
  }

  const handleDelete = (id: string) => {
    console.log('Delete selection ID:', id)
  }

  const handleSave = (data: SelectionFormData) => {
    console.log('Saved selection data:', data)
    setViewMode('list')
    setSelectedSelection(null)
  }

  const handleCancel = () => {
    setViewMode('list')
    setSelectedSelection(null)
  }

  if (viewMode === 'add' || viewMode === 'edit') {
    return (
      <div className="p-6">
        <SelectionForm
          initialData={selectedSelection}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      </div>
    )
  }

  if (viewMode === 'detail' && selectedSelection) {
    return (
      <div>
        <SelectionDetail
          data={selectedSelection}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onBack={handleCancel}
        />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Selection"
          description="Kelola data seleksi kontrak dan pantau status pekerjaan."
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
              <Button
                leftIcon={<Plus className="h-4 w-4" />}
                onClick={handleAdd}
                size="default"
                className="w-full md:max-w-32"
              >
                Tambah
              </Button>
            </>
          }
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
                <SelectBox
                  title="Unit Kerja"
                  options={[]}
                  selectedValues={[]}
                  onChange={() => {}}
                />
                <SelectBox
                  title="Kontraktor"
                  options={[]}
                  selectedValues={[]}
                  onChange={() => {}}
                />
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
            <SelectionTable
              data={MOCK_DATA}
              pagination={{
                currentPage: 1,
                totalPage: 1,
                size: 10,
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

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        onConfirm={handleConfirmBulkDelete}
        title="Hapus Seleksi Terpilih"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data seleksi terpilih? Data yang dihapus tidak dapat dikembalikan.`}
        confirmText="Hapus"
        cancelText="Batal"
        variant="destructive"
      />
    </div>
  )
}
