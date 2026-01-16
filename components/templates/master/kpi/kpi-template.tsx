'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import { KpiForm, KpiFormData, KpiTable } from '@/components/organisms/master'
import { Kpi } from '@/types/master/kpi'

const MOCK_DATA: Kpi[] = [
  {
    id: '1',
    criteria: 'Jumlah tenaga kerja',
    indicator: 'Daftar',
    sequence: 1,
    max_score: 10,
    piece: 'Kali',
    parent_id: 'agging Indicator',
    spln_type: 'SPLN U1.006: 2025',
  },
  {
    id: '2',
    criteria: 'Jumlah tenaga kerja',
    indicator: 'Daftar',
    sequence: 2,
    max_score: 15,
    piece: 'Dokumen',
    polarity: 110,
    parent_id: '	Leading Indicator',
    spln_type: 'SPLN 2021',
  },
]

const MOCK_PAGINATION = {
  currentPage: 0,
  totalPage: 1,
  pageSize: 10,
  totalData: 5,
}

type ViewMode = 'list' | 'form'

export function MasterKpiTemplate() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<KpiFormData | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [selectedParent, setSelectedParent] = useState<string[]>([])
  const [selectedSPLN, setSelectedSPLN] = useState<string[]>([])

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const selectedCount = Object.keys(rowSelection).length

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (data: KpiFormData) => {
    setEditingData(data)
    setViewMode('form')
  }

  const handleSave = (data: KpiFormData) => {
    console.log('Saved:', data)
    setViewMode('list')
    setEditingData(null)
  }

  const handleCancel = () => {
    setViewMode('list')
    setEditingData(null)
  }

  const handleDelete = () => {
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = () => {
    if (deleteId) {
      console.log('Delete:', deleteId)
      setShowDeleteModal(false)
      setDeleteId(null)
    }
  }

  const handleConfirmBulkDelete = () => {
    console.log('Bulk Delete:', rowSelection)
    setShowBulkDeleteModal(false)
    setRowSelection({})
  }

  if (viewMode === 'form') {
    return (
      <div className="ml-1 lg:ml-3 mt-1 lg:mt-2">
        <KpiForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Template KPI"
          description="Halaman manajemen daftar soal-soal KPI."
          actions={
            <>
              {selectedCount > 0 && (
                <Button
                  variant="destructive"
                  className="w-full md:max-w-32 animate-in fade-in zoom-in duration-200"
                  leftIcon={<Trash2 className="h-4 w-4" />}
                  onClick={handleDelete}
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
                    placeholder="Cari kriteria, indikator, atau satuan..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex w-full flex-col md:flex-row gap-4">
                    <SelectBox
                      title="Pilih Parent"
                      options={[
                        { label: 'Unit Pelaksana Jakarta', value: 'up_jakarta' },
                        { label: 'Unit Pelaksana Bandung', value: 'up_bandung' },
                        { label: 'Unit Pelaksana Surabaya', value: 'up_surabaya' },
                        { label: 'Unit Pelaksana Semarang', value: 'up_semarang' },
                        { label: 'Unit Pelaksana Jogja', value: 'up_jogja' },
                        { label: 'Unit Pelaksana Serang', value: 'up_Serang' },
                      ]}
                      selectedValues={selectedParent}
                      onChange={setSelectedParent}
                      className="w-full lg:w-60"
                    />
                    <SelectBox
                      title="Pilih SPLN"
                      options={[
                        { label: 'Tampil', value: 'true' },
                        { label: 'Tidak Tampil', value: 'false' },
                      ]}
                      selectedValues={selectedSPLN}
                      onChange={setSelectedSPLN}
                      className="w-full lg:w-60"
                    />
                  </div>
                  <Button
                    className="gap-3 transition"
                    disabled={selectedParent.length === 0 && selectedSPLN.length === 0}
                  >
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <KpiTable
              data={MOCK_DATA}
              pagination={MOCK_PAGINATION}
              onPageChange={(page) => console.log('Fetch page:', page)}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
              onEdit={handleEdit}
            />
          </div>
        </div>
      </div>

      <ConfirmationModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="Hapus KPI?"
        description="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus KPI Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
