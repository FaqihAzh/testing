'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import { SoalForm, SoalTable } from '@/components/organisms/master'
import { Soal, SoalFormData } from '@/types/master/soal'

const MOCK_DATA: Soal[] = [
  {
    id: '1',
    number: 24,
    question: 'Pekerjaan yang dilakukan sudah sesuai JSA.',
    module: 'WIP',
    description_1:
      'Pastikan bahwa pekerjaan yang dilapangan sudah dilakukan sesuai dengan mitigasi risiko yang disampaikan dalam dokumen JSA.',
    spln_type: 'SPLN U1.006: 2025',
  },
  {
    id: '2',
    number: 36,
    question:
      'Apakah perusahaan Saudara memiliki program sosialisasi K3L seperti prosedur, regulasi K3, dan Incident Lesson Learned?',
    module: 'WIP',
    description_1: 'Tidak dapat melampirkan eviden tertulis/ dokumen tidak sesuai/palsu.',
    description_2: 'Melampirkan program kerja K3L.',
    spln_type: 'SPLN U1.006: 2025',
  },
]

const MOCK_PAGINATION = {
  currentPage: 0,
  totalPage: 1,
  pageSize: 10,
  totalData: 3,
}

type ViewMode = 'list' | 'form'

export function MasterSoalTemplate() {
  const [rowSelection, setRowSelection] = useState({})
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<Soal | null>(null)
  const [search, setSearch] = useState('')
  const [selectedSPLN, setSelectedSPLN] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const selectedCount = Object.keys(rowSelection).length

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (item: Soal) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleSave = (data: SoalFormData) => {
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
        <SoalForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Template Soal"
          description="Halaman manajemen daftar soal."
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
          <div className="w-full shadow-sm">
            <div className="bg-bg-primary p-4 rounded-md border-t-4 space-y-3 border-primary ">
              <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
                <div className="w-full lg:w-2/5">
                  <Input
                    leftIcon={
                      <div className="bg-primary-foreground p-2 rounded-sm">
                        <Search className="size-4 text-primary" />
                      </div>
                    }
                    placeholder="Cari soal, jenis, atau deskripsi..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex flex-col md:flex-row w-full gap-4">
                    <SelectBox
                      title="Pilih Jenis"
                      options={[
                        { label: 'Notifikasi', value: 'notifikasi' },
                        { label: 'Verifikasi', value: 'verifikasi' },
                        { label: 'Reset Password', value: 'reset_password' },
                        { label: 'Invoice', value: 'invoice' },
                        { label: 'Reminder', value: 'reminder' },
                      ]}
                      selectedValues={selectedTypes}
                      onChange={setSelectedTypes}
                      className="w-full lg:w-60"
                    />
                    <SelectBox
                      title="Pilih SPLN"
                      options={[
                        { label: 'SPLN 2021', value: '2021' },
                        { label: 'SPLN 2025', value: '2025' },
                      ]}
                      selectedValues={selectedSPLN}
                      onChange={setSelectedSPLN}
                      className="w-full lg:w-60"
                    />
                  </div>

                  <Button
                    className="gap-3 transition"
                    disabled={selectedSPLN.length === 0 && selectedTypes.length === 0}
                  >
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <SoalTable
              data={MOCK_DATA}
              pagination={MOCK_PAGINATION}
              onPageChange={(page) => console.log('Fetch page:', page)}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>

      <ConfirmationModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="Hapus Soal?"
        description="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus Soal Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
