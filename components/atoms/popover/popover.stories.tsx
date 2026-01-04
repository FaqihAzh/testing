import type { Meta, StoryObj } from '@storybook/react'
import { Settings2 } from 'lucide-react'

import { Button, Typography } from '@/components/atoms'

import { Popover, PopoverContent, PopoverTrigger } from './popover'

const meta: Meta<typeof Popover> = {
  title: 'Components/UI/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Typography variant="h4" className="font-medium leading-none">
              Dimensions
            </Typography>
            <Typography variant="p" className="text-sm text-text-secondary">
              Set the dimensions for the layer.
            </Typography>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

export const WithForm: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon">
          <Settings2 className="size-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <Typography variant="h4" className="font-medium leading-none">
              Settings
            </Typography>
            <Typography variant="p" className="text-sm text-text-secondary">
              Manage your project preferences.
            </Typography>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <label htmlFor="width" className="text-sm">
                Width
              </label>
              <input
                id="width"
                className="col-span-2 h-8 border rounded px-2 text-sm"
                defaultValue="100%"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label htmlFor="height" className="text-sm">
                Height
              </label>
              <input
                id="height"
                className="col-span-2 h-8 border rounded px-2 text-sm"
                defaultValue="25px"
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}
