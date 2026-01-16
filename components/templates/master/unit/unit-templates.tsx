'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import { UnitForm, UnitFormData, UnitTable } from '@/components/organisms/master/unit'
import { Unit } from '@/types/master/unit'

const MOCK_API_RESPONSE = {
  code: '200',
  message: 'Data Unit berhasil ditemukan',
  data: {
    item: [
      {
        id: '1',
        code: '01.21.7.2',
        iam_code: '41001301',
        name: 'Unit Layanan Pusat Listrik Tenaga Mesin Gas (ULPLTMG) Sungai Gelam',
        level: 'Unit Layanan',
        address: 'Jl. Utama No. 123, Sungai Gelam',
        phone: '0741-123456',
        fax: '0741-123457',
        email: 'ulp.sungaigelam@pln.co.id',
        category: 'PLTMG',
        process_category: 'Pembangkitan',
        city: 'Kota Jambi',
        parent: 'Unit Pelaksana Pengendalian Pembangkitan (UPDK) Jambi',
        is_active: true,
      },
      // ...
    ],
    pagination: {
      currentPage: 0,
      totalPage: 1,
      size: 5,
      totalData: 1,
    },
  },
}

type ViewMode = 'list' | 'form' | 'detail'

export default function MasterUnitTemplates() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<Unit | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const selectedCount = Object.keys(rowSelection).length

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (item: Unit) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleDetail = (item: Unit) => {
    setEditingData(item)
    setViewMode('detail')
  }

  const handleSave = (data: UnitFormData) => {
    console.log('Saved data:', data)
    setViewMode('list')
    setEditingData(null)
  }

  const handleCancel = () => {
    setViewMode('list')
    setEditingData(null)
  }

  const handleToggleActive = (id: string) => {
    console.log('Toggle active status for ID:', id)
  }

  const handleDelete = () => {
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = () => {
    if (deleteId) {
      console.log('Delete ID:', deleteId)
      setShowDeleteModal(false)
      setDeleteId(null)
    }
  }

  const handleConfirmBulkDelete = () => {
    console.log('Bulk delete:', rowSelection)
    setShowBulkDeleteModal(false)
    setRowSelection({})
  }

  if (viewMode === 'form' || viewMode === 'detail') {
    return (
      <div className="ml-1 lg:ml-3 mt-1 lg:mt-2">
        <UnitForm
          initialData={editingData}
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
        {/* Header Section */}
        <PageHeader
          title="Master Unit"
          description="Halaman manajemen Kategori Risiko berdasarkan nilai risiko."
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
                    placeholder="Cari kode, nama unit, atau kota..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <SelectBox
                    title="Pilih Kategori"
                    options={[
                      { label: 'PLTMG', value: 'PLTMG' },
                      { label: 'PLTD', value: 'PLTD' },
                      { label: 'PLTP', value: 'PLTP' },
                      { label: 'ULP', value: 'ULP' },
                    ]}
                    selectedValues={selectedCategories}
                    onChange={setSelectedCategories}
                    className="w-full lg:w-60"
                  />

                  <Button className="gap-3 transition" disabled={selectedCategories.length === 0}>
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <UnitTable
              data={MOCK_API_RESPONSE.data.item}
              pagination={MOCK_API_RESPONSE.data.pagination}
              onPageChange={(page) => console.log('Fetch page:', page)}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDetail={handleDetail}
              onToggleActive={handleToggleActive}
            />
          </div>
        </div>
      </div>

      <ConfirmationModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        title="Hapus Unit?"
        description="Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan."
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus Unit Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${selectedCount} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
