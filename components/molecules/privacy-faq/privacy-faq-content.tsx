'use client'

import { ChevronDown } from 'lucide-react'

import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/atoms'
import { cn } from '@/lib'
import { sanitizeHTML } from '@/lib/utils/sanitize-html'

export interface NormalizedContent {
  id: string
  title: string
  content: string
}

interface PrivacyFAQContentProps {
  data: NormalizedContent[]
}

export function PrivacyFAQContent({ data }: PrivacyFAQContentProps) {
  if (!data || data.length === 0) return null

  return (
    <div className="space-y-4">
      {data.map((item) => {
        const isFirstItem = data.indexOf(item) === 0
        return (
          <Collapsible key={item.id} className="w-full" open={isFirstItem ? true : undefined}>
            <CollapsibleTrigger asChild>
              <Button
                variant="multiline"
                size="none"
                className={cn(
                  'w-full justify-between py-4 px-5 hover:bg-gray-50 rounded-lg',
                  'border border-border-primary group transition-all ',
                )}
              >
                <span
                  className={cn(
                    'text-sm font-semibold text-text-primary max-w-[90%]',
                    'transition-all duration-300',
                    'group-data-[state=closed]:line-clamp-1',
                    'group-data-[state=closed]:overflow-hidden',
                    'group-data-[state=open]:line-clamp-none',
                    'group-data-[state=open]:whitespace-normal',
                    'group-data-[state=open]:break-words',
                  )}
                  dangerouslySetInnerHTML={{ __html: sanitizeHTML(item.title) }}
                />
                {!isFirstItem && (
                  <ChevronDown className="w-4 h-4 text-text-secondary shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                )}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="px-5 py-4 bg-white border border-t-0 border-border-primary rounded-b-lg -mt-1 shadow-sm">
                <div
                  className={cn('text-sm text-text-secondary leading-relaxed text-justify')}
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHTML(item.content),
                  }}
                />
              </div>
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </div>
  )
}
