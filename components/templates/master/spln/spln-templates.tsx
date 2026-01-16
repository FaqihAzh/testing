'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import { SplnForm, SplnFormData, SplnTable } from '@/components/organisms/master/spln'
import { Spln } from '@/types/master/spln'

const MOCK_API_RESPONSE = {
  code: '200',
  message: 'Data SPLN berhasil ditemukan',
  data: {
    item: [
      {
        id: '1',
        name: 'SPLN 2021',
        description: 'Peraturan PLN 2021',
        start_date: '2021-01-01',
        end_date: '2025-12-09',
        attachment: 'https://example.com/spln-2021.pdf',
      },
      {
        id: '2',
        name: 'SPLN U1.006: 2025',
        description: 'Peraturan PLN 2025',
        start_date: '2025-12-10',
        end_date: '2025-12-31',
        attachment: 'https://example.com/spln-2025.pdf',
      },
    ],
    pagination: {
      currentPage: 0,
      totalPage: 1,
      size: 5,
      totalData: 2,
    },
  },
}

type ViewMode = 'list' | 'form'

export default function MasterSplnTemplates() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<Spln | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [selectedYears, setSelectedYears] = useState<string[]>([])

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const selectedCount = Object.keys(rowSelection).length

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (item: Spln) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleSave = (data: SplnFormData) => {
    console.log('Saved data:', data)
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
        <SplnForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        {/* Header Section */}
        <PageHeader
          title="Master SPLN"
          description="Halaman manajemen data SPLN (Standar PLN)."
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

        {/* Content Section */}
        <div className="px-5 md:px-6 md:pt-2 space-y-4">
          <div className="w-full">
            <div className="bg-bg-primary p-4 rounded-md border-t-4 space-y-3 border-primary shadow-sm">
              <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
                <div className="w-full lg:w-2/5">
                  <Input
                    leftIcon={
                      <div className="bg-primary-foreground p-2 rounded-sm">
                        <Search className="size-4 text-primary" />
                      </div>
                    }
                    placeholder="Cari nama atau deskripsi..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <SelectBox
                    title="Tahun Berlaku"
                    options={[
                      { label: '2025', value: '2025' },
                      { label: '2024', value: '2024' },
                      { label: '2021', value: '2021' },
                    ]}
                    selectedValues={selectedYears}
                    onChange={setSelectedYears}
                    className="w-full lg:w-60"
                  />

                  <Button className="gap-3 transition" disabled={selectedYears.length === 0}>
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <SplnTable
              data={MOCK_API_RESPONSE.data.item}
              pagination={MOCK_API_RESPONSE.data.pagination}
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
        title="Hapus Data SPLN?"
        description="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus Data SPLN Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
