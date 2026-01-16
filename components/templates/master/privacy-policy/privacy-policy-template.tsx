'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader } from '@/components/molecules'
import {
  PolicyTable,
  PrivacyPolicyForm,
  PrivacyPolicyFormData,
} from '@/components/organisms/master'
import { PrivacyPolicy } from '@/types/master/privacy-policy'

const MOCK_DATA: PrivacyPolicy[] = [
  {
    id: '1',
    sequence: '1',
    title: 'B. Penggunaan Data Pribadi',
    description:
      'Website CSMS PLN Korporat dapat menggunakan Data Pribadi yang diperoleh dan dikumpulkan dari Pengguna sebagaimana disebutkan dalam bagian sebelumnya untuk hal-hal sebagai berikut.',
  },
  {
    id: '2',
    sequence: '2',
    title: 'E. Pilihan Pengguna dan Transparansi',
    description:
      'Perangkat seluler pada umumnya (iOS dan Android) memiliki pengaturan sehingga aplikasi Website CSMS PLN Korporat tidak dapat mengakses data tertentu tanpa persetujuan dari Pengguna.',
  },
  {
    id: '3',
    sequence: '3',
    title: 'C.Pengungkapan Data Pribadi Pengguna',
    description:
      'Website CSMS PLN Korporat berkomitmen untuk menjaga kerahasiaan Data Pribadi Pengguna yang berada di bawah kendali Website CSMS PLN Korporat dan menjamin tidak ada pengungkapan, penjualan, pengalihan, distribusi dan/atau peminjaman Data Pribadi Pengguna kepada pihak ketiga lain, tanpa persetujuan dari Pengguna.',
  },
]

const MOCK_PAGINATION = {
  currentPage: 0,
  totalPage: 1,
  pageSize: 10,
  totalData: 3,
}

type ViewMode = 'list' | 'form'

export function MasterPrivacyPolicyTemplate() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<PrivacyPolicy | null>(null)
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

  const handleEdit = (item: PrivacyPolicy) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleSave = (data: PrivacyPolicyFormData) => {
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
        <PrivacyPolicyForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Template Privacy Policy"
          description="Halaman manajemen konten kebijakan privasi aplikasi."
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
            <div className="bg-bg-primary p-4 rounded-md bsequence-t-4 space-y-3 bsequence-primary shadow-sm">
              <div className="w-full flex justify-between gap-2">
                <div className="w-full md:w-3/5 lg:w-2/5">
                  <Input
                    leftIcon={
                      <div className="bg-primary-foreground p-2 rounded-sm">
                        <Search className="size-4 text-primary" />
                      </div>
                    }
                    placeholder="Cari judul, deskripsi, atau urutan..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <PolicyTable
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
        title="Hapus Privacy Policy?"
        description="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus Privacy Policy Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
