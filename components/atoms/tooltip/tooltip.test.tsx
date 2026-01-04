import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip'

describe('Tooltip Component', () => {
  it('renders correctly and shows content on hover', async () => {
    const user = userEvent.setup()

    render(
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button>Hover me</button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Tooltip Information</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    )

    const trigger = screen.getByRole('button', { name: /hover me/i })
    await user.hover(trigger)

    const contents = await screen.findAllByText(/tooltip information/i)
    expect(contents.length).toBeGreaterThanOrEqual(1)

    const visualContent = contents.find((el) => el.closest('[data-slot="tooltip-content"]'))
    expect(visualContent).toBeInTheDocument()
  })
})
