import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Popover, PopoverContent, PopoverTrigger } from './popover'

describe('Popover Component', () => {
  it('should render trigger and show content on click', async () => {
    const user = userEvent.setup()
    render(
      <Popover>
        <PopoverTrigger>Click Me</PopoverTrigger>
        <PopoverContent>
          <div data-testid="popover-data">Popover Content</div>
        </PopoverContent>
      </Popover>,
    )

    const trigger = screen.getByRole('button', { name: /click me/i })
    expect(trigger).toBeInTheDocument()

    await user.click(trigger)

    const content = await screen.findByTestId('popover-data')
    expect(content).toBeInTheDocument()
    expect(content).toHaveTextContent('Popover Content')
  })

  it('should apply custom className to PopoverContent', async () => {
    const user = userEvent.setup()
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent className="custom-class">Content</PopoverContent>
      </Popover>,
    )

    await user.click(screen.getByText('Open'))

    const contentContainer = await screen.findByText('Content')
    const popoverBox = contentContainer.closest('[data-slot="popover-content"]')

    expect(popoverBox).toHaveClass('custom-class')
  })

  it('should close when clicking outside', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <div data-testid="outside">Outside Area</div>
        <Popover>
          <PopoverTrigger>Toggle</PopoverTrigger>
          <PopoverContent>
            <div>Inside Content</div>
          </PopoverContent>
        </Popover>
      </div>,
    )

    await user.click(screen.getByText('Toggle'))
    expect(await screen.findByText('Inside Content')).toBeInTheDocument()

    await user.click(screen.getByTestId('outside'))

    await waitFor(() => {
      expect(screen.queryByText('Inside Content')).not.toBeInTheDocument()
    })
  })
})
