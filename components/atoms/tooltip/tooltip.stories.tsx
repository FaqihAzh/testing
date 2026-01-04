import type { Meta, StoryObj } from '@storybook/react'
import { Info } from 'lucide-react'

import { Button, Typography } from '@/components/atoms'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/UI/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider delayDuration={200}>
        <div className="flex h-32 items-center justify-center">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover for info</Button>
      </TooltipTrigger>
      <TooltipContent>
        <Typography variant="p">This is a helpful tooltip message.</Typography>
      </TooltipContent>
    </Tooltip>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" leftIcon={<Info className="h-4 w-4" />}>
          Need help?
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <Typography variant="p">Contact support for further assistance.</Typography>
      </TooltipContent>
    </Tooltip>
  ),
}

export const Positions: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {['top', 'right', 'left', 'bottom'].map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline">{side}</Button>
          </TooltipTrigger>
          <TooltipContent side={side as 'top' | 'right' | 'left' | 'bottom'}>
            <Typography variant="p">Tooltip on {side}</Typography>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}
