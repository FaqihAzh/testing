'use client'

import { useState } from 'react'

import { Shield, Slash } from 'lucide-react'

import { Button, Typography } from '@/components/atoms'
import { PrivacyFAQModal, privacyPolicyData } from '@/components/molecules'
import { useMediaQuery } from '@/hooks'
import { cn } from '@/lib'

export function Footer() {
  const [isOpen, setIsOpen] = useState(false)
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <>
      <footer className="flex-shrink-0 border-t border-border-primary bg-white">
        <div className="py-1 flex items-center justify-center gap-2">
          <Typography variant="p" className="text-center text-xs text-text-secondary">
            © {new Date().getFullYear()} New CSMS
          </Typography>
          <Slash className="h-3 w-3 text-text-secondary rotate-135" />
          <Button
            variant="ghost"
            onClick={() => setIsOpen(true)}
            className={cn(
              '!px-0 flex items-center gap-1 text-xs text-text-secondary hover:text-primary hover:bg-transparent transition-colors',
              'group',
            )}
          >
            <Shield className="h-4 w-4 group-hover:text-primary transition-colors" />
            <span className="font-medium underline">Privacy Policy</span>
          </Button>
        </div>
      </footer>

      <PrivacyFAQModal
        type="privacy"
        open={isOpen}
        onOpenChange={setIsOpen}
        mode={isMobile ? 'drawer' : 'dialog'}
        data={privacyPolicyData}
      />
    </>
  )
}
