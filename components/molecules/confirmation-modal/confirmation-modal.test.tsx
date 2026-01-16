import { ReactNode } from 'react'

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { ConfirmationModal } from './confirmation-modal'

vi.mock('@/components/atoms', () => ({
  Dialog: ({ open, children }: { open: boolean; children: ReactNode }) =>
    open ? <div data-testid="dialog">{children}</div> : null,
  DialogContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DialogHeader: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DialogFooter: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children: ReactNode }) => <h1>{children}</h1>,
  DialogDescription: ({ children }: { children: ReactNode }) => <p>{children}</p>,
  Drawer: ({ open, children }: { open: boolean; children: ReactNode }) =>
    open ? <div data-testid="drawer">{children}</div> : null,
  DrawerContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DrawerHeader: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DrawerFooter: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DrawerTitle: ({ children }: { children: ReactNode }) => <h1>{children}</h1>,
  DrawerDescription: ({ children }: { children: ReactNode }) => <p>{children}</p>,
  Button: ({ children, onClick, ...props }: { children: ReactNode; onClick?: () => void }) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
}))

const mocks = vi.hoisted(() => {
  return {
    useMediaQuery: vi.fn(),
  }
})

vi.mock('@/hooks/use-media-query', () => ({
  useMediaQuery: mocks.useMediaQuery,
}))

describe('ConfirmationModal', () => {
  const defaultProps = {
    open: true,
    onOpenChange: vi.fn(),
    title: 'Test Title',
    description: 'Test Description',
    onConfirm: vi.fn(),
  }

  it('renders as Dialog on Desktop', () => {
    mocks.useMediaQuery.mockReturnValue(true) // Desktop
    render(<ConfirmationModal {...defaultProps} />)

    expect(screen.getByTestId('dialog')).toBeInTheDocument()
    expect(screen.queryByTestId('drawer')).not.toBeInTheDocument()
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
  })

  it('renders as Drawer on Mobile', () => {
    mocks.useMediaQuery.mockReturnValue(false) // Mobile
    render(<ConfirmationModal {...defaultProps} />)

    expect(screen.getByTestId('drawer')).toBeInTheDocument()
    expect(screen.queryByTestId('dialog')).not.toBeInTheDocument()
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
  })

  it('calls onConfirm when confirm button is clicked', () => {
    mocks.useMediaQuery.mockReturnValue(true)
    render(<ConfirmationModal {...defaultProps} />)

    fireEvent.click(screen.getByText('Confirm'))
    expect(defaultProps.onConfirm).toHaveBeenCalled()
  })

  it('calls onOpenChange(false) when cancel button is clicked', () => {
    mocks.useMediaQuery.mockReturnValue(true)
    render(<ConfirmationModal {...defaultProps} />)

    fireEvent.click(screen.getByText('Cancel'))
    expect(defaultProps.onOpenChange).toHaveBeenCalledWith(false)
  })

  it('shows custom texts', () => {
    mocks.useMediaQuery.mockReturnValue(true)
    render(<ConfirmationModal {...defaultProps} confirmText="Yes, do it" cancelText="No, stop" />)

    expect(screen.getByText('Yes, do it')).toBeInTheDocument()
    expect(screen.getByText('No, stop')).toBeInTheDocument()
  })
})
