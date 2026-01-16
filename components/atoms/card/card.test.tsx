import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'

describe('Card Components', () => {
  describe('Card', () => {
    it('should render a card element', () => {
      const { container } = render(<Card>Test Content</Card>)
      const cardElement = container.querySelector('[data-slot="card"]')
      expect(cardElement).toBeInTheDocument()
    })

    it('should render card with correct classes', () => {
      const { container } = render(<Card>Test Content</Card>)
      const cardElement = container.querySelector('[data-slot="card"]')
      expect(cardElement).toHaveClass(
        'bg-card',
        'text-card-foreground',
        'flex',
        'flex-col',
        'gap-6',
        'rounded-xl',
        'border',
        'py-6',
        'shadow-sm',
      )
    })

    it('should apply custom className', () => {
      const { container } = render(<Card className="custom-class">Test Content</Card>)
      const cardElement = container.querySelector('[data-slot="card"]')
      expect(cardElement).toHaveClass('custom-class')
    })

    it('should accept children', () => {
      render(<Card>Test Content</Card>)
      expect(screen.getByText('Test Content')).toBeInTheDocument()
    })

    it('should forward additional props', () => {
      const { container } = render(
        <Card data-testid="custom-card" id="my-card">
          Content
        </Card>,
      )
      const cardElement = container.querySelector('[data-slot="card"]')
      expect(cardElement).toHaveAttribute('data-testid', 'custom-card')
      expect(cardElement).toHaveAttribute('id', 'my-card')
    })
  })

  describe('CardHeader', () => {
    it('should render card header element', () => {
      const { container } = render(<CardHeader>Header Content</CardHeader>)
      const headerElement = container.querySelector('[data-slot="card-header"]')
      expect(headerElement).toBeInTheDocument()
    })

    it('should render header with correct classes', () => {
      const { container } = render(<CardHeader>Header Content</CardHeader>)
      const headerElement = container.querySelector('[data-slot="card-header"]')
      expect(headerElement).toHaveClass(
        '@container/card-header',
        'grid',
        'auto-rows-min',
        'grid-rows-[auto_auto]',
        'items-start',
        'gap-2',
        'px-6',
      )
    })

    it('should apply custom className', () => {
      const { container } = render(
        <CardHeader className="custom-header">Header Content</CardHeader>,
      )
      const headerElement = container.querySelector('[data-slot="card-header"]')
      expect(headerElement).toHaveClass('custom-header')
    })

    it('should accept children', () => {
      render(<CardHeader>Header Content</CardHeader>)
      expect(screen.getByText('Header Content')).toBeInTheDocument()
    })
  })

  describe('CardTitle', () => {
    it('should render card title element', () => {
      const { container } = render(<CardTitle>Title Text</CardTitle>)
      const titleElement = container.querySelector('[data-slot="card-title"]')
      expect(titleElement).toBeInTheDocument()
    })

    it('should render title with correct classes', () => {
      const { container } = render(<CardTitle>Title Text</CardTitle>)
      const titleElement = container.querySelector('[data-slot="card-title"]')
      expect(titleElement).toHaveClass('leading-none', 'font-semibold')
    })

    it('should apply custom className', () => {
      const { container } = render(<CardTitle className="text-lg">Title Text</CardTitle>)
      const titleElement = container.querySelector('[data-slot="card-title"]')
      expect(titleElement).toHaveClass('text-lg')
    })

    it('should accept children', () => {
      render(<CardTitle>Title Text</CardTitle>)
      expect(screen.getByText('Title Text')).toBeInTheDocument()
    })
  })

  describe('CardDescription', () => {
    it('should render card description element', () => {
      const { container } = render(<CardDescription>Description Text</CardDescription>)
      const descElement = container.querySelector('[data-slot="card-description"]')
      expect(descElement).toBeInTheDocument()
    })

    it('should render description with correct classes', () => {
      const { container } = render(<CardDescription>Description Text</CardDescription>)
      const descElement = container.querySelector('[data-slot="card-description"]')
      expect(descElement).toHaveClass('text-muted-foreground', 'text-sm')
    })

    it('should apply custom className', () => {
      const { container } = render(
        <CardDescription className="text-xs">Description Text</CardDescription>,
      )
      const descElement = container.querySelector('[data-slot="card-description"]')
      expect(descElement).toHaveClass('text-xs')
    })

    it('should accept children', () => {
      render(<CardDescription>Description Text</CardDescription>)
      expect(screen.getByText('Description Text')).toBeInTheDocument()
    })
  })

  describe('CardAction', () => {
    it('should render card action element', () => {
      const { container } = render(<CardAction>Action Content</CardAction>)
      const actionElement = container.querySelector('[data-slot="card-action"]')
      expect(actionElement).toBeInTheDocument()
    })

    it('should render action with correct classes', () => {
      const { container } = render(<CardAction>Action Content</CardAction>)
      const actionElement = container.querySelector('[data-slot="card-action"]')
      expect(actionElement).toHaveClass(
        'col-start-2',
        'row-span-2',
        'row-start-1',
        'self-start',
        'justify-self-end',
      )
    })

    it('should apply custom className', () => {
      const { container } = render(
        <CardAction className="custom-action">Action Content</CardAction>,
      )
      const actionElement = container.querySelector('[data-slot="card-action"]')
      expect(actionElement).toHaveClass('custom-action')
    })

    it('should accept children', () => {
      render(<CardAction>Action Content</CardAction>)
      expect(screen.getByText('Action Content')).toBeInTheDocument()
    })
  })

  describe('CardContent', () => {
    it('should render card content element', () => {
      const { container } = render(<CardContent>Content Text</CardContent>)
      const contentElement = container.querySelector('[data-slot="card-content"]')
      expect(contentElement).toBeInTheDocument()
    })

    it('should render content with correct classes', () => {
      const { container } = render(<CardContent>Content Text</CardContent>)
      const contentElement = container.querySelector('[data-slot="card-content"]')
      expect(contentElement).toHaveClass('px-6')
    })

    it('should apply custom className', () => {
      const { container } = render(
        <CardContent className="custom-content">Content Text</CardContent>,
      )
      const contentElement = container.querySelector('[data-slot="card-content"]')
      expect(contentElement).toHaveClass('custom-content')
    })

    it('should accept children', () => {
      render(<CardContent>Content Text</CardContent>)
      expect(screen.getByText('Content Text')).toBeInTheDocument()
    })
  })

  describe('CardFooter', () => {
    it('should render card footer element', () => {
      const { container } = render(<CardFooter>Footer Content</CardFooter>)
      const footerElement = container.querySelector('[data-slot="card-footer"]')
      expect(footerElement).toBeInTheDocument()
    })

    it('should render footer with correct classes', () => {
      const { container } = render(<CardFooter>Footer Content</CardFooter>)
      const footerElement = container.querySelector('[data-slot="card-footer"]')
      expect(footerElement).toHaveClass('flex', 'items-center', 'px-6')
    })

    it('should apply custom className', () => {
      const { container } = render(
        <CardFooter className="custom-footer">Footer Content</CardFooter>,
      )
      const footerElement = container.querySelector('[data-slot="card-footer"]')
      expect(footerElement).toHaveClass('custom-footer')
    })

    it('should accept children', () => {
      render(<CardFooter>Footer Content</CardFooter>)
      expect(screen.getByText('Footer Content')).toBeInTheDocument()
    })
  })

  describe('Card Composition', () => {
    it('should render complete card structure', () => {
      const { container } = render(
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card Description</CardDescription>
          </CardHeader>
          <CardContent>Card Content</CardContent>
          <CardFooter>Card Footer</CardFooter>
        </Card>,
      )

      expect(container.querySelector('[data-slot="card"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-header"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-title"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-description"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-content"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-footer"]')).toBeInTheDocument()
    })

    it('should render card with header and action', () => {
      const { container } = render(
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardAction>Action Button</CardAction>
          </CardHeader>
          <CardContent>Content</CardContent>
        </Card>,
      )

      expect(container.querySelector('[data-slot="card"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-action"]')).toBeInTheDocument()
      expect(screen.getByText('Action Button')).toBeInTheDocument()
    })

    it('should render minimal card with only content', () => {
      const { container } = render(
        <Card>
          <CardContent>Only Content</CardContent>
        </Card>,
      )

      expect(container.querySelector('[data-slot="card"]')).toBeInTheDocument()
      expect(container.querySelector('[data-slot="card-content"]')).toBeInTheDocument()
      expect(screen.getByText('Only Content')).toBeInTheDocument()
    })
  })
})
