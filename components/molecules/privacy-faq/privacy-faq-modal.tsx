'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Drawer,
  DrawerContent,
  ScrollArea,
} from '@/components/atoms'

import { NormalizedContent, PrivacyFAQContent } from './privacy-faq-content'

export interface FAQItem {
  id: string
  question: string
  answer: string
  sequence: string
}

export interface PrivacyItem {
  id: string
  title: string
  description: string
  sequence: string
}

interface ContentWrapperProps {
  title: string
  mode: 'dialog' | 'drawer'
  data: NormalizedContent[]
}

const ModalBody = ({ title, mode, data }: ContentWrapperProps) => (
  <>
    <DialogHeader className="px-6 py-4 border-b border-border-primary">
      <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
    </DialogHeader>
    <ScrollArea className={mode === 'drawer' ? 'h-[70vh] px-6 py-6' : 'max-h-[70vh] px-6 py-4'}>
      <PrivacyFAQContent data={data} />
    </ScrollArea>
  </>
)

type PrivacyFAQModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode?: 'dialog' | 'drawer'
} & ({ type: 'faq'; data: FAQItem[] } | { type: 'privacy'; data: PrivacyItem[] })

export function PrivacyFAQModal(props: PrivacyFAQModalProps) {
  const { open, onOpenChange, mode = 'dialog', type, data } = props

  const normalizedData: NormalizedContent[] = data.map((item) => {
    if (type === 'faq') {
      const faq = item as FAQItem
      return { id: faq.id, title: faq.question, content: faq.answer }
    }
    const privacy = item as PrivacyItem
    return { id: privacy.id, title: privacy.title, content: privacy.description }
  })

  const title = type === 'faq' ? 'Frequently Asked Questions' : 'CSMS PLN Privacy Policy'

  if (mode === 'drawer') {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="h-[65%] overflow-hidden flex flex-col">
          <ModalBody title={title} mode={mode} data={normalizedData} />
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[65vh] max-w-3xl p-0 overflow-hidden">
        <ModalBody title={title} mode={mode} data={normalizedData} />
      </DialogContent>
    </Dialog>
  )
}
