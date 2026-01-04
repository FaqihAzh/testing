import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { ChevronDown } from 'lucide-react'

import { Button, Typography } from '@/components/atoms'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

const meta: Meta<typeof Collapsible> = {
  title: 'Components/UI/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Collapsible>

const BasicCollapsible = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-[350px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <Typography className="text-sm font-semibold">@peduarte starred 3 repositories</Typography>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            />
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 font-mono text-sm">@radix-ui/primitives</div>

      <CollapsibleContent className="space-y-2 mt-2">
        <div className="rounded-md border px-4 py-3 font-mono text-sm mb-2">@radix-ui/colors</div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm mb-2">@stitches/react</div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export const Basic: Story = {
  render: () => <BasicCollapsible />,
}

export const Uncontrolled: Story = {
  render: () => (
    <Collapsible className="w-[350px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4">
        <Typography className="text-sm font-semibold">Can I use this in my project?</Typography>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            Toggle
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 text-sm">
        Yes. Free to use for personal and commercial projects.
      </div>
      <CollapsibleContent>
        <div className="rounded-md border px-4 py-3 text-sm">
          No attribution required, but appreciated!
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
}

const NestedCollapsible = () => {
  const [parent, setParent] = useState(false)
  const [child1, setChild1] = useState(false)
  const [child2, setChild2] = useState(false)

  return (
    <Collapsible open={parent} onOpenChange={setParent} className="w-[400px] space-y-2">
      <div className="flex items-center justify-between space-x-4 px-4 py-2 bg-gray-100 rounded">
        <Typography variant="h4" className="text-sm font-semibold">
          Parent Section
        </Typography>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm" className="w-9 p-0">
            <ChevronDown className={`h-4 w-4 transition-transform ${parent ? 'rotate-180' : ''}`} />
          </Button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="pl-6 space-y-3 mt-2">
        <Collapsible open={child1} onOpenChange={setChild1} className="space-y-2">
          <div className="flex items-center justify-between space-x-4 px-4 py-2 bg-gray-50 rounded">
            <Typography className="text-sm font-medium">Child Section 1</Typography>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-9 p-0">
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${child1 ? 'rotate-180' : ''}`}
                />
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="pl-4">
            <div className="rounded-md border px-4 py-2 text-sm">Nested content 1</div>
          </CollapsibleContent>
        </Collapsible>
        <Collapsible open={child2} onOpenChange={setChild2} className="space-y-2">
          <div className="flex items-center justify-between space-x-4 px-4 py-2 bg-gray-50 rounded">
            <h4 className="text-sm font-medium">Child Section 2</h4>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-9 p-0">
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${child2 ? 'rotate-180' : ''}`}
                />
              </Button>
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent className="pl-4">
            <div className="rounded-md border px-4 py-2 text-sm">Nested content 2</div>
          </CollapsibleContent>
        </Collapsible>
      </CollapsibleContent>
    </Collapsible>
  )
}

export const Nested: Story = {
  render: () => <NestedCollapsible />,
}
