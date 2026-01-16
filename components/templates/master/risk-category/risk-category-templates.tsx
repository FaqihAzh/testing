'use client'

import { useState } from 'react'

import { Plus, Search, Trash2 } from 'lucide-react'

import {
  Button,
  Input,
  // Loader,
} from '@/components/atoms'
import { ConfirmationModal, PageHeader, SelectBox } from '@/components/molecules'
import {
  RiskCategoryForm,
  RiskCategoryFormData,
  RiskCategoryTable,
} from '@/components/organisms/master/risk-category'
import {
  useCreateRiskCategory,
  useDeleteRiskCategory,
  // useGetRiskCategories,
  useUpdateRiskCategory,
} from '@/hooks'
import { RiskCategory } from '@/types/master/risk-category'

type ViewMode = 'list' | 'form'

export default function MasterRiskCategoryTemplates() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<RiskCategory | null>(null)
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({})
  const [search, setSearch] = useState('')
  const [selectedLevels, setSelectedLevels] = useState<string[]>([])

  const [, /* page */ setPage] = useState(1)
  const [size /* setSize */] = useState(5)

  const selectedCount = Object.keys(rowSelection).length

  // const { data: response, isLoading } = useGetRiskCategories({
  //   page,
  //   size,
  //   search,
  // })

  const response = {
    code: '200',
    message: 'Data Kategori Risiko berhasil ditemukan',
    data: {
      item: [
        {
          id: '162b5c4c-2322-4d2e-bcbd-a55d3b665105',
          min_value: 96,
          max_value: 100,
          description: 'Risiko Maksimal',
          created_at: '2026-01-09T10:02:10.727+07:00',
          updated_at: '2026-01-08T16:10:18.83279+07:00',
        },
        {
          id: '68cf563e-ecea-42dc-bfca-cfa86d5985b4',
          min_value: 91,
          max_value: 95,
          description: 'Risiko Ekstrem',
          created_at: '2026-01-09T10:02:09.727+07:00',
          updated_at: '2026-01-08T16:10:18.83279+07:00',
        },
        {
          id: '8e15b229-85f2-4e9d-ac65-bb38763b73b4',
          min_value: 81,
          max_value: 90,
          description: 'Risiko Sangat Kritis',
          created_at: '2026-01-09T10:02:08.727+07:00',
          updated_at: '2026-01-08T16:10:18.83279+07:00',
        },
        {
          id: '5da77682-a500-436a-a5a3-5d5189ee2b44',
          min_value: 71,
          max_value: 80,
          description: 'Risiko Kritis',
          created_at: '2026-01-09T10:02:07.727+07:00',
          updated_at: '2026-01-08T16:10:18.83279+07:00',
        },
        {
          id: 'c02aefb5-bcf8-4354-a9b1-dd1a7b1a727a',
          min_value: 61,
          max_value: 70,
          description: 'Risiko Sangat Tinggi',
          created_at: '2026-01-09T10:02:06.727+07:00',
          updated_at: '2026-01-08T16:10:18.83279+07:00',
        },
      ],
      pagination: {
        currentPage: 1,
        totalPage: 1,
        size: 5,
      },
    },
  }

  const createMutation = useCreateRiskCategory()
  const updateMutation = useUpdateRiskCategory()
  const deleteMutation = useDeleteRiskCategory()

  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false)

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (item: RiskCategory) => {
    setEditingData(item)
    setViewMode('form')
  }

  const handleSave = async (data: RiskCategoryFormData) => {
    try {
      if (!editingData) {
        await createMutation.mutateAsync(data as RiskCategoryFormData)
      } else {
        await updateMutation.mutateAsync({ id: editingData.id, data: data as RiskCategoryFormData })
      }
      setViewMode('list')
      setEditingData(null)
    } catch (error) {
      console.error('Failed to save:', error)
    }
  }

  const handleDelete = () => {
    setShowBulkDeleteModal(true)
  }

  const handleConfirmBulkDelete = async () => {
    const ids = Object.keys(rowSelection)
    if (ids.length === 0) return

    try {
      await Promise.all(ids.map((id) => deleteMutation.mutateAsync(id)))
      setRowSelection({})
      setShowBulkDeleteModal(false)
    } catch (error) {
      console.error('Failed to delete:', error)
    }
  }

  const handleRowDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id)
    } catch (error) {
      console.error('Failed to delete:', error)
    }
  }

  const handleCancel = () => {
    setViewMode('list')
    setEditingData(null)
  }

  if (viewMode === 'form') {
    return (
      <div className="ml-1 lg:ml-3 mt-1 lg:mt-2">
        <RiskCategoryForm initialData={editingData} onSave={handleSave} onCancel={handleCancel} />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        {/* Header Section */}
        <PageHeader
          title="Kategori Risiko"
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
                    placeholder="Cari deskripsi risiko..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <SelectBox
                    title="Pilih Level"
                    options={[
                      { label: 'Sangat Rendah', value: 'sangat_rendah' },
                      { label: 'Rendah', value: 'rendah' },
                      { label: 'Sedang', value: 'sedang' },
                      { label: 'Tinggi', value: 'tinggi' },
                      { label: 'Sangat Tinggi', value: 'sangat_tinggi' },
                    ]}
                    selectedValues={selectedLevels}
                    onChange={setSelectedLevels}
                    className="w-full lg:w-72"
                  />

                  <Button className="gap-3 transition" disabled={selectedLevels.length === 0}>
                    Apply Filter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="pb-4 w-full">
            {isLoading ? (
              <div className="flex justify-center items-center h-64 bg-white rounded-md border border-neutral-200">
                <Loader size="lg" variant="primary" />
              </div>
            ) : (
              <RiskCategoryTable
                data={response?.data?.item || []}
                pagination={{
                  currentPage: (response?.data?.pagination?.currentPage || 1) - 1,
                  totalPage: response?.data?.pagination?.totalPage || 1,
                  size: response?.data?.pagination?.size || size,
                  totalData:
                    response?.data?.pagination?.totalData ||
                    (response?.data?.pagination?.totalPage || 1) *
                    (response?.data?.pagination?.size || size),
                }}
                onPageChange={(p) => setPage(p + 1)}
                rowSelection={rowSelection}
                onRowSelectionChange={setRowSelection}
                onEdit={handleEdit}
                onDelete={handleRowDelete}
              />
            )}
          </div> */}

          <div className="pb-4 w-full">
            <RiskCategoryTable
              data={response?.data?.item || []}
              pagination={{
                currentPage: (response?.data?.pagination?.currentPage || 1) - 1,
                totalPage: response?.data?.pagination?.totalPage || 1,
                size: response?.data?.pagination?.size || size,
                totalData:
                  (response?.data?.pagination?.totalPage || 1) *
                  (response?.data?.pagination?.size || size),
              }}
              onPageChange={(p) => setPage(p + 1)}
              rowSelection={rowSelection}
              onRowSelectionChange={setRowSelection}
              onEdit={handleEdit}
              onDelete={handleRowDelete}
            />
          </div>
        </div>
      </div>
      <ConfirmationModal
        open={showBulkDeleteModal}
        onOpenChange={setShowBulkDeleteModal}
        title="Hapus Kategori Risiko Terpilih?"
        description={`Apakah Anda yakin ingin menghapus ${Object.keys(rowSelection).length} data ini? Tindakan ini tidak dapat dibatalkan.`}
        variant="destructive"
        confirmText="Hapus"
        cancelText="Batal"
        onConfirm={handleConfirmBulkDelete}
      />
    </div>
  )
}
