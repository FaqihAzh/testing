'use client'

import { useCallback, useEffect, useMemo } from 'react'

import { usePathname, useRouter } from 'next/navigation'

import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

import { Button, ScrollArea } from '@/components/atoms'
import { MenuItem } from '@/components/organisms'
import { getSidebarMenuItems } from '@/lib'

interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const currentPage = pathname.split('/').filter(Boolean).pop() || 'dashboard'

  const handleNavigate = useCallback(
    (page: string) => {
      router.push(`/${page}`)
      onClose()
    },
    [router, onClose],
  )

  const menuItems = useMemo(
    () => getSidebarMenuItems(currentPage, handleNavigate),
    [currentPage, handleNavigate],
  )

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={onClose}
          />

          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 250,
              mass: 0.8,
            }}
            className="fixed left-0 top-0 bottom-0 w-[280px] bg-white z-50 flex flex-col md:hidden shadow-xl"
          >
            <div className="flex items-center justify-between px-5 border-b border-border-primary flex-shrink-0 h-16">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center rounded-lg flex-shrink-0 w-8 h-8 bg-gradient-to-b from-primary to-primary-dark shadow-md">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M9 1.5L2.25 5.25V11.25C2.25 14.565 5.985 16.875 9 16.875C12.015 16.875 15.75 14.565 15.75 11.25V5.25L9 1.5Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.75 9L8.25 10.5L11.25 7.5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <h4 className="text-text-primary text-[15px] font-semibold leading-[22.5px]">
                    CSMS
                  </h4>
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onClose}
                className="transition-colors text-text-secondary hover:bg-bg-secondary"
              >
                <X size={20} className="hover:text-primary" />
              </Button>
            </div>

            <ScrollArea className="flex-1 pt-2.5 pb-2.5">
              <nav>
                {menuItems.map((item, index) => (
                  <MenuItem key={index} {...item} collapsed={false} />
                ))}
              </nav>
            </ScrollArea>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
