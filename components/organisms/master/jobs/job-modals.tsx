'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  Typography,
  VisuallyHidden,
} from '@/components/atoms'
import { useMediaQuery } from '@/hooks/use-media-query'
import { Job, JobFormData, JobSubFormData } from '@/types/master/jobs'

import { JobForm } from './job-form'
import { JobSubForm } from './job-sub-form'

interface JobModalsProps {
  open: boolean
  setOpen: (open: boolean) => void
  formType: 'level1' | 'sub'
  selectedParent: Job | null
  editingJob: Job | null
  onSaveLevel1: (data: JobFormData) => void
  onSaveSubJob: (data: JobSubFormData) => void
}

export function JobModals({
  open,
  setOpen,
  formType,
  selectedParent,
  editingJob,
  onSaveLevel1,
  onSaveSubJob,
}: JobModalsProps) {
  const isMobile = useMediaQuery('(max-width: 768px)')

  const isEdit = !!editingJob
  const formTitle =
    formType === 'level1'
      ? isEdit
        ? 'Edit Bidang'
        : 'Tambah Bidang'
      : isEdit
        ? 'Edit Sub Pekerjaan'
        : 'Tambah Sub Pekerjaan'
  const formDescription =
    formType === 'level1'
      ? 'Isi formulir berikut untuk mengelola data bidang pekerjaan.'
      : `Mengelola data sub pekerjaan untuk ${selectedParent?.name || 'bidang ini'}.`

  const renderFormContent = () =>
    formType === 'level1' ? (
      <div className="flex flex-col gap-1">
        <VisuallyHidden>
          <Typography variant="h2">{formTitle}</Typography>
        </VisuallyHidden>
        <JobForm
          onSave={onSaveLevel1}
          onCancel={() => setOpen(false)}
          initialData={editingJob ? { name: editingJob.name } : undefined}
        />
      </div>
    ) : (
      <div className="flex flex-col gap-1">
        <VisuallyHidden>
          <Typography variant="h2">{formTitle}</Typography>
        </VisuallyHidden>
        <JobSubForm
          onSave={onSaveSubJob}
          onCancel={() => setOpen(false)}
          parentName={selectedParent?.name}
          parentLevel={selectedParent?.level}
          initialData={
            editingJob
              ? {
                  name: editingJob.name,
                  sub: editingJob.sub as 2 | 3,
                  riskCategory: editingJob.riskCategory,
                }
              : undefined
          }
        />
      </div>
    )

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          <VisuallyHidden>
            <DrawerHeader>
              <DrawerTitle>{formTitle}</DrawerTitle>
              <DrawerDescription>{formDescription}</DrawerDescription>
            </DrawerHeader>
          </VisuallyHidden>
          {renderFormContent()}
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden border-none focus:outline-none">
        <VisuallyHidden>
          <DialogHeader>
            <DialogTitle>{formTitle}</DialogTitle>
            <DialogDescription>{formDescription}</DialogDescription>
          </DialogHeader>
        </VisuallyHidden>
        {renderFormContent()}
      </DialogContent>
    </Dialog>
  )
}
