'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { PageHeader, SelectBox } from '@/components/molecules'
import { EmailForm, EmailFormData, EmailTable } from '@/components/organisms/master'
import { Email } from '@/types/master/email'

const MOCK_DATA: Email[] = [
  { id: '1', type: 'Notifikasi', body: 'Pemberitahuan sistem', is_active: true },
  { id: '2', type: 'Verifikasi', body: 'Email verifikasi akun', is_active: true },
  { id: '3', type: 'Reset Password', body: 'Instruksi reset password', is_active: true },
  { id: '4', type: 'Invoice', body: 'Tagihan dan invoice', is_active: false },
  { id: '5', type: 'Reminder', body: 'Pengingat jadwal', is_active: true },
]

const MOCK_PAGINATION = {
  currentPage: 0,
  totalPage: 1,
  pageSize: 10,
  totalData: 5,
}

type ViewMode = 'list' | 'form'

export function MasterEmailTemplate() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<Email | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const selectedCount = Object.keys(rowSelection).length

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (item: Email) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleSave = (data: EmailFormData) => {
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
    return <EmailForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Master Email"
          description="Halaman manajemen daftar email."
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
                    placeholder="Cari email..."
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
                      title="Pilih Status"
                      options={[
                        { label: 'Aktif', value: 'true' },
                        { label: 'Tidak Aktif', value: 'false' },
                      ]}
                      selectedValues={selectedStatuses}
                      onChange={setSelectedStatuses}
                      className="w-full lg:w-60"
                    />
                  </div>

                  <Button
                    className="gap-3 transition"
                    disabled={selectedTypes.length === 0 && selectedStatuses.length === 0}
                  >
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <EmailTable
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
    </div>
  )
}
