'use client'

import { useState } from 'react'

import { Plus, Search } from 'lucide-react'

import { Button, Input } from '@/components/atoms'
import { PageHeader } from '@/components/molecules'
import { UserDetail, UserForm, UserTable } from '@/components/organisms'
import { UserData, UserDataDetail, UserDataForm } from '@/types/user'

const MOCK_DATA: UserData[] = [
  {
    id: 'teyygygcyg-dchdbfvh-jnjfrne',
    username: 'johndoe',
    name: 'Jonathan Doe',
    is_active: true,
    group_name: 'Tim Prakualifikasi',
    unit_name: 'Unit Induk Pusat',
    position: 'PJ LAKSK3L DAN KAM',
    last_login: '2024-06-01',
  },
]

const MOCK_DETAIL_MAP: Record<string, UserDataDetail> = {
  'teyygygcyg-dchdbfvh-jnjfrne': {
    id: 'teyygygcyg-dchdbfvh-jnjfrne',
    username: 'johndoe',
    name: 'Jonathan Doe',
    is_active: true,
    group_name: 'Tim Prakualifikasi',
    unit_name: 'Unit Induk Pusat',
    position: 'PJ LAKSK3L DAN KAM',
    last_login: '2024-06-01',
    no_hp: '081234567890',
    credentials: [
      { id: 'admin', name: 'Administrator', is_assigned: true },
      { id: 'tim-prakualifikasi', name: 'Tim Prakualifikasi', is_assigned: true },
      { id: 'pimpinan-unit', name: 'Pimpinan Unit', is_assigned: false },
      { id: 'pejabat-pengendalian-k3l', name: 'Pejabat Pengendalian K3', is_assigned: false },
      { id: 'pimpinan-unit-induk', name: 'Pimpinan Unit Induk', is_assigned: false },
      { id: 'evp-k3l', name: 'EVP K3L', is_assigned: false },
      { id: 'pengawas-pekerjaan', name: 'Pengawas Pekerjaan', is_assigned: false },
      { id: 'pengawas-k3', name: 'Pengawas K3', is_assigned: false },
      { id: 'k3l', name: 'K3L', is_assigned: false },
      { id: 'admin-unit', name: 'Admin Unit', is_assigned: false },
    ],
  },
}

const MOCK_FORM_MAP: Record<string, UserDataForm> = {
  'teyygygcyg-dchdbfvh-jnjfrne': {
    username: 'johndoe',
    password: '',
    email: 'johndoe@example.com',
    nama: 'Jonathan Doe',
    no_hp: '081234567890',
    group_name: 'tim_prakualifikasi',
    photo: '',
    unit_id: 'up_jakarta',
    nip: '198001012000011001',
    pernr: '10001234',
    position: 'PJ LAKSK3L DAN KAM',
    unit_code: 'UIP',
    unit: 'Unit Induk Pusat',
    address: 'Jl. Example No. 123',
    fax: '021-1234567',
    category: 'Permanent',
    city: 'Jakarta',
    parent: 'HQ',
    level: 'Manager',
    unit_type: 'Head Office',
    iam_code: 'IAM001',
    process_category: 'Core',
    is_active: true,
  },
}

const MOCK_PAGINATION = {
  currentPage: 0,
  totalPage: 1,
  pageSize: 10,
  totalData: 1,
}

type ViewMode = 'list' | 'form' | 'detail'

export function UserTemplate() {
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [editingData, setEditingData] = useState<UserDataForm | null>(null)
  const [detailData, setDetailData] = useState<UserDataDetail | null>(null)
  const [search, setSearch] = useState('')

  const handleAdd = () => {
    setEditingData(null)
    setViewMode('form')
  }

  const handleEdit = (id: string) => {
    const formData = MOCK_FORM_MAP[id]
    if (formData) {
      setEditingData(formData)
      setViewMode('form')
    }
  }

  const handleView = (id: string) => {
    const detail = MOCK_DETAIL_MAP[id]
    if (detail) {
      setDetailData(detail)
      setViewMode('detail')
    }
  }

  const handleSave = (data: UserDataForm) => {
    console.log('Saved:', data)
    setViewMode('list')
    setEditingData(null)
  }

  const handleCancel = () => {
    setViewMode('list')
    setEditingData(null)
    setDetailData(null)
  }

  const handleSaveCredentials = (credentialIds: string[]) => {
    console.log('Save credentials:', credentialIds)
    if (detailData) {
      const updatedCredentials = detailData.credentials.map((cred) => ({
        ...cred,
        is_assigned: credentialIds.includes(cred.id),
      }))
      setDetailData({ ...detailData, credentials: updatedCredentials })
    }
  }

  if (viewMode === 'form') {
    return (
      <div className="ml-1 lg:ml-3 mt-1 lg:mt-2">
        <UserForm
          initialData={editingData}
          onSave={handleSave}
          onCancel={handleCancel}
          unitOptions={[
            { label: 'Unit Pelaksana Jakarta', value: 'up_jakarta' },
            { label: 'Unit Pelaksana Bandung', value: 'up_bandung' },
            { label: 'Unit Pelaksana Surabaya', value: 'up_surabaya' },
            { label: 'Unit Pelaksana Semarang', value: 'up_semarang' },
            { label: 'Unit Pelaksana Jogja', value: 'up_jogja' },
            { label: 'Unit Pelaksana Serang', value: 'up_Serang' },
          ]}
          groupOptions={[
            { label: 'Tim Prakualifikasi', value: 'tim_prakualifikasi' },
            { label: 'Tim Evaluasi', value: 'tim_evaluasi' },
            { label: 'Tim Verifikasi', value: 'tim_verifikasi' },
          ]}
        />
      </div>
    )
  }

  if (viewMode === 'detail' && detailData) {
    return (
      <div className="ml-1 lg:ml-3 mt-1 lg:mt-2">
        <UserDetail
          data={detailData}
          onBack={handleCancel}
          onSaveCredentials={handleSaveCredentials}
        />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        <PageHeader
          title="Manajamen User"
          description="Halaman manajemen user dan kredensial pada aplikasi CSMS."
          actions={
            <>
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
                    placeholder="Cari username, nama, atau unit..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pb-4 w-full">
            <UserTable
              data={MOCK_DATA}
              pagination={MOCK_PAGINATION}
              onPageChange={(page) => console.log('Fetch page:', page)}
              onEdit={handleEdit}
              onView={handleView}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
