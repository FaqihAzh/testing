import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

describe('Collapsible', () => {
  it('renders correctly and toggles visibility', () => {
    render(
      <Collapsible>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent data-testid="content">Content</CollapsibleContent>
      </Collapsible>,
    )

    const trigger = screen.getByText('Toggle')
    let content = screen.queryByTestId('content')

    if (content) {
      expect(content).toHaveAttribute('data-state', 'closed')
    }

    fireEvent.click(trigger)
    content = screen.getByTestId('content')
    expect(content).toHaveAttribute('data-state', 'open')
    expect(content).toBeVisible()

    fireEvent.click(trigger)
    expect(content).toHaveAttribute('data-state', 'closed')
  })

  it('works in controlled mode', () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <Collapsible open={false} onOpenChange={onOpenChange}>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent data-testid="content">Content</CollapsibleContent>
      </Collapsible>,
    )

    fireEvent.click(screen.getByText('Toggle'))
    expect(onOpenChange).toHaveBeenCalledWith(true)

    rerender(
      <Collapsible open={true} onOpenChange={onOpenChange}>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent data-testid="content">Content</CollapsibleContent>
      </Collapsible>,
    )

    expect(screen.getByTestId('content')).toHaveAttribute('data-state', 'open')
  })

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup()
    render(
      <Collapsible>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent data-testid="content">Content</CollapsibleContent>
      </Collapsible>,
    )

    const trigger = screen.getByRole('button', { name: /toggle/i })

    trigger.focus()

    await user.keyboard('{Enter}')

    await waitFor(() => {
      expect(screen.getByTestId('content')).toHaveAttribute('data-state', 'open')
    })

    await user.keyboard(' ')

    await waitFor(() => {
      expect(screen.getByTestId('content')).toHaveAttribute('data-state', 'closed')
    })
  })

  it('applies custom className', () => {
    render(
      <Collapsible open={true}>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent data-testid="content" className="custom-class">
          Content
        </CollapsibleContent>
      </Collapsible>,
    )
    expect(screen.getByTestId('content')).toHaveClass('custom-class')
  })
})
