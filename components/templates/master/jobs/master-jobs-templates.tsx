'use client'

import { useState } from 'react'

import { ChevronDown, ChevronUp, Filter, Plus, Search } from 'lucide-react'

import { Button, Input, NestedTable } from '@/components/atoms'
import { PageHeader } from '@/components/molecules'
import { JobModals, getJobColumns } from '@/components/organisms/master/jobs'
import { Job, JobFormData, JobSubFormData } from '@/types/master/jobs'

const mockJobs: Job[] = [
  {
    id: 'field-1',
    name: 'BIDANG DISTRIBUSI',
    level: 1,
    children: [
      {
        id: 'job-1',
        name: 'PENGOPERASIAN GARDU INDUK',
        level: 2,
        children: [
          {
            id: 'subjob-1-1',
            name: 'Pengamatan/pengecekan transformator',
            level: 3,
            children: [
              {
                id: 'assessment-1-1-1',
                name: 'Pengecekan transformator dan kabin TM',
                level: 4,
                sub: 3,
                riskCategory: 'Risiko Tinggi',
                riskLevel: 'Risiko Tinggi',
              },
            ],
          },
        ],
      },
    ],
  },
]

export function MasterJobsTemplates() {
  const [jobs, setJobs] = useState<Job[]>(mockJobs)
  const [open, setOpen] = useState(false)
  const [formType, setFormType] = useState<'level1' | 'sub'>('level1')
  const [selectedParent, setSelectedParent] = useState<Job | null>(null)
  const [editingJob, setEditingJob] = useState<Job | null>(null)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(false)

  const handleAddSubJob = (parent: Job) => {
    setFormType('sub')
    setSelectedParent(parent)
    setEditingJob(null)
    setOpen(true)
  }

  const handleEditJob = (job: Job) => {
    setEditingJob(job)
    if (job.level === 1) {
      setFormType('level1')
    } else {
      setFormType('sub')
    }
    setOpen(true)
  }

  const handleDeleteJob = (id: string) => {
    const deleteRecursively = (list: Job[]): Job[] => {
      return list
        .filter((item) => item.id !== id)
        .map((item) => ({
          ...item,
          children: item.children ? deleteRecursively(item.children) : undefined,
        }))
    }
    setJobs(deleteRecursively(jobs))
  }

  const handleSaveLevel1 = (data: JobFormData) => {
    setOpen(false)
  }

  const handleSaveSubJob = (data: JobSubFormData) => {
    setOpen(false)
  }

  // Columns definition
  const columns = getJobColumns({
    onAddSub: handleAddSubJob,
    onEdit: handleEditJob,
    onDelete: handleDeleteJob,
  })

  const getRowClassName = (job: Job) => {
    if (job.level === 1)
      return 'bg-[#BBDEFB] hover:bg-[#E3F2FD] transition-colors border-l-4 border-l-blue-600'
    if (job.level === 2)
      return 'bg-[#FFF9C4] hover:bg-[#FFFDE7] transition-colors border-l-4 border-l-amber-500'
    if (job.level === 3)
      return 'bg-[#C8E6C9] hover:bg-[#E8F5E9] transition-colors border-l-4 border-l-emerald-600'
    return 'bg-white hover:bg-gray-50 transition-colors'
  }

  return (
    <div className="w-full">
      <div className="flex flex-col space-y-4">
        {/* Header Section */}
        <PageHeader
          title="Master Pekerjaan"
          description="Kelola hierarki data pekerjaan dan sub-pekerjaan."
          actions={
            <>
              <Button
                leftIcon={<Plus className="h-4 w-4" />}
                onClick={() => {
                  setEditingJob(null)
                  setFormType('level1')
                  setOpen(true)
                }}
                size="default"
                className="w-full md:max-w-32"
              >
                Tambah
              </Button>
            </>
          }
        />

        {/* Content Section */}
        <div className="mx-8 space-y-4">
          <div className="w-full">
            <div className="bg-bg-primary p-4 rounded-md border-t-4 space-y-3 border-primary shadow-sm">
              <div className="w-full flex justify-between gap-2">
                <div className="w-2/5">
                  <Input
                    leftIcon={
                      <div className="bg-primary-foreground p-2 rounded-sm">
                        <Search className="size-4 text-primary" />
                      </div>
                    }
                    placeholder="Cari pekerjaan..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="flex">
                  <Button
                    className="gap-3 transition"
                    leftIcon={<Filter className="size-4" />}
                    rightIcon={
                      filters ? (
                        <ChevronUp className="size-4" />
                      ) : (
                        <ChevronDown className="size-4" />
                      )
                    }
                    onClick={() => setFilters(!filters)}
                  >
                    Filter
                  </Button>
                </div>
              </div>

              {filters && (
                <div className="flex flex-col gap-2">
                  <p>Filter</p>
                  <div className="p-4 border border-dashed rounded text-sm text-text-secondary">
                    Filter content placeholder (Level, Risiko, dll)
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pb-4 w-full">
            <NestedTable
              data={jobs}
              columns={columns}
              getSubRows={(row) => row.children}
              maxDepth={4}
              pageSize={10}
              enablePagination
              enableFiltering
              enableRowSelection={false}
              emptyMessage="Belum ada data pekerjaan"
              getRowClassName={getRowClassName}
              externalFilterValue={search}
            />
          </div>
        </div>
      </div>

      <JobModals
        open={open}
        setOpen={setOpen}
        formType={formType}
        selectedParent={selectedParent}
        editingJob={editingJob}
        onSaveLevel1={handleSaveLevel1}
        onSaveSubJob={handleSaveSubJob}
      />
    </div>
  )
}
