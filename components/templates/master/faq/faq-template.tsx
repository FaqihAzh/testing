'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader } from '@/components/molecules'
import { FaqForm, FaqTable } from '@/components/organisms/master'
import { Faq, FaqFormData } from '@/types/master/faq'

const MOCK_DATA: Faq[] = [
  {
    id: '1',
    sequence: '1',
    question: 'Apakan sertifikat CSMS di setiap unit induk dapat dipakai di unit induk lainya ?',
    answer:
      'Betul, sertifikat CSMS berlaku nasional , sehingga hanya cukup mendaftar di salah satu unit induk saja. dan ketika sudah terbit sertifikatnya dapat digunakan untuk seluruh unit induk sesuai dengan level risiko pekerjaannya. ',
    is_show: true,
  },
  {
    id: '2',
    sequence: '1',
    question: 'Apakan sertifikat CSMS di setiap unit induk dapat dipakai di unit induk lainya ?',
    answer:
      'Betul, sertifikat CSMS berlaku nasional , sehingga hanya cukup mendaftar di salah satu unit induk saja. dan ketika sudah terbit sertifikatnya dapat digunakan untuk seluruh unit induk sesuai dengan level risiko pekerjaannya. ',
    is_show: true,
  },
  {
    id: '3',
    sequence: '2',
    question: 'Apakan sertifikat CSMS di setiap unit induk dapat dipakai di unit induk lainya ?',
    answer:
      'Betul, sertifikat CSMS berlaku nasional , sehingga hanya cukup mendaftar di salah satu unit induk saja. dan ketika sudah terbit sertifikatnya dapat digunakan untuk seluruh unit induk sesuai dengan level risiko pekerjaannya. ',
    is_show: false,
  },
]

const MOCK_PAGINATION = {
  currentPage: 0,
  totalPage: 1,
  pageSize: 10,
  totalData: 3,
}

type ViewMode = 'list' | 'form'

export function MasterFaqTemplate() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<Faq | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const selectedCount = Object.keys(rowSelection).length

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (item: Faq) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleSave = (data: FaqFormData) => {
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
        <FaqForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Template FAQ"
          description="Halaman manajemen daftar Frequently Asked Question."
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
            <div className="bg-bg-primary p-4 rounded-md border-t-4 space-y-3 border-primary shadow-sm">
              <div className="w-full flex justify-between gap-2">
                <div className="w-full lg:w-2/5">
                  <Input
                    leftIcon={
                      <div className="bg-primary-foreground p-2 rounded-sm">
                        <Search className="size-4 text-primary" />
                      </div>
                    }
                    placeholder="Cari pertanyaan, jawaban, atau urutan..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <FaqTable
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
        title="Hapus FAQ?"
        description="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus FAQ Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
