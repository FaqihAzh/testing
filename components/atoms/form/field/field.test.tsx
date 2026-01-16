import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from './field'

describe('Field Components', () => {
  describe('FieldSet', () => {
    it('renders fieldset with correct data-slot', () => {
      render(<FieldSet />)
      expect(screen.getByRole('group')).toHaveAttribute('data-slot', 'field-set')
    })

    it('applies default classes', () => {
      const { container } = render(<FieldSet />)
      expect(container.querySelector('fieldset')).toHaveClass('flex', 'flex-col', 'gap-6')
    })

    it('merges custom className', () => {
      const { container } = render(<FieldSet className="custom-class" />)
      expect(container.querySelector('fieldset')).toHaveClass('custom-class')
    })
  })

  describe('FieldLegend', () => {
    it('renders legend element', () => {
      render(<FieldLegend>Test Legend</FieldLegend>)
      expect(screen.getByText('Test Legend')).toBeInTheDocument()
    })

    it('sets variant to legend by default', () => {
      const { container } = render(<FieldLegend />)
      expect(container.querySelector('legend')).toHaveAttribute('data-variant', 'legend')
    })

    it('sets variant to label when specified', () => {
      const { container } = render(<FieldLegend variant="label" />)
      expect(container.querySelector('legend')).toHaveAttribute('data-variant', 'label')
    })
  })

  describe('FieldGroup', () => {
    it('renders div with correct data-slot', () => {
      const { container } = render(<FieldGroup />)
      expect(container.querySelector('[data-slot="field-group"]')).toBeInTheDocument()
    })

    it('applies flex and layout classes', () => {
      const { container } = render(<FieldGroup />)
      expect(container.querySelector('[data-slot="field-group"]')).toHaveClass(
        'flex',
        'w-full',
        'flex-col',
      )
    })
  })

  describe('Field', () => {
    it('renders with vertical orientation by default', () => {
      const { container } = render(<Field />)
      expect(container.querySelector('[data-slot="field"]')).toHaveAttribute(
        'data-orientation',
        'vertical',
      )
    })

    it('renders with horizontal orientation', () => {
      const { container } = render(<Field orientation="horizontal" />)
      expect(container.querySelector('[data-slot="field"]')).toHaveAttribute(
        'data-orientation',
        'horizontal',
      )
    })

    it('renders with responsive orientation', () => {
      const { container } = render(<Field orientation="responsive" />)
      expect(container.querySelector('[data-slot="field"]')).toHaveAttribute(
        'data-orientation',
        'responsive',
      )
    })

    it('has role group', () => {
      render(<Field />)
      expect(screen.getByRole('group')).toBeInTheDocument()
    })
  })

  describe('FieldContent', () => {
    it('renders with correct data-slot', () => {
      const { container } = render(<FieldContent />)
      expect(container.querySelector('[data-slot="field-content"]')).toBeInTheDocument()
    })
  })

  describe('FieldLabel', () => {
    it('renders label element', () => {
      render(<FieldLabel>Test Label</FieldLabel>)
      expect(screen.getByText('Test Label')).toBeInTheDocument()
    })

    it('applies correct data-slot', () => {
      const { container } = render(<FieldLabel />)
      expect(container.querySelector('[data-slot="field-label"]')).toBeInTheDocument()
    })
  })

  describe('FieldTitle', () => {
    it('renders with correct data-slot', () => {
      const { container } = render(<FieldTitle>Title</FieldTitle>)
      expect(container.querySelector('[data-slot="field-label"]')).toBeInTheDocument()
    })

    it('displays children content', () => {
      render(<FieldTitle>Test Title</FieldTitle>)
      expect(screen.getByText('Test Title')).toBeInTheDocument()
    })
  })

  describe('FieldDescription', () => {
    it('renders paragraph with correct data-slot', () => {
      const { container } = render(<FieldDescription>Test Description</FieldDescription>)
      expect(container.querySelector('[data-slot="field-description"]')).toBeInTheDocument()
    })

    it('displays description text', () => {
      render(<FieldDescription>Test Description</FieldDescription>)
      expect(screen.getByText('Test Description')).toBeInTheDocument()
    })
  })

  describe('FieldSeparator', () => {
    it('renders with correct data-slot', () => {
      const { container } = render(<FieldSeparator />)
      expect(container.querySelector('[data-slot="field-separator"]')).toBeInTheDocument()
    })

    it('renders separator without content', () => {
      const { container } = render(<FieldSeparator />)
      expect(container.querySelector('[data-slot="field-separator"]')).toHaveAttribute(
        'data-content',
        'false',
      )
    })

    it('renders separator with content', () => {
      const { container } = render(<FieldSeparator>Or</FieldSeparator>)
      expect(container.querySelector('[data-slot="field-separator"]')).toHaveAttribute(
        'data-content',
        'true',
      )
      expect(screen.getByText('Or')).toBeInTheDocument()
    })
  })

  describe('FieldError', () => {
    it('returns null when no errors or children', () => {
      const { container } = render(<FieldError />)
      expect(container.firstChild).toBeNull()
    })

    it('renders children when provided', () => {
      render(<FieldError>Custom error</FieldError>)
      expect(screen.getByText('Custom error')).toBeInTheDocument()
    })

    it('renders single error message', () => {
      render(<FieldError errors={[{ message: 'Error 1' }]} />)
      expect(screen.getByText('Error 1')).toBeInTheDocument()
    })

    it('renders multiple error messages as list', () => {
      render(<FieldError errors={[{ message: 'Error 1' }, { message: 'Error 2' }]} />)
      expect(screen.getByText('Error 1')).toBeInTheDocument()
      expect(screen.getByText('Error 2')).toBeInTheDocument()
    })

    it('has role alert', () => {
      render(<FieldError errors={[{ message: 'Error' }]} />)
      expect(screen.getByRole('alert')).toBeInTheDocument()
    })
  })
})
