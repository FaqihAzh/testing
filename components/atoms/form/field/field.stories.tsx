import type { Meta, StoryObj } from '@storybook/react'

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

const meta = {
  title: 'Components/UI/Field',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <FieldContent>
        <input type="email" placeholder="you@example.com" />
      </FieldContent>
      <FieldDescription>We&apos;ll never share your email.</FieldDescription>
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <Field>
      <FieldLabel>Password</FieldLabel>
      <FieldContent>
        <input type="password" />
      </FieldContent>
      <FieldError errors={[{ message: 'Password is required' }]} />
    </Field>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <Field orientation="horizontal">
      <FieldLabel>Remember me</FieldLabel>
      <FieldContent>
        <input type="checkbox" />
      </FieldContent>
    </Field>
  ),
}

export const FieldSetExample: Story = {
  render: () => (
    <FieldSet>
      <FieldLegend>Contact Information</FieldLegend>
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldContent>
          <input type="text" placeholder="John Doe" />
        </FieldContent>
      </Field>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <FieldContent>
          <input type="email" placeholder="john@example.com" />
        </FieldContent>
      </Field>
    </FieldSet>
  ),
}

export const FieldGroupExample: Story = {
  render: () => (
    <FieldGroup>
      <FieldTitle>Personal Information</FieldTitle>
      <Field>
        <FieldLabel>First Name</FieldLabel>
        <FieldContent>
          <input type="text" />
        </FieldContent>
      </Field>
      <Field>
        <FieldLabel>Last Name</FieldLabel>
        <FieldContent>
          <input type="text" />
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
}

export const WithSeparator: Story = {
  render: () => (
    <FieldSet>
      <Field>
        <FieldLabel>Username</FieldLabel>
        <FieldContent>
          <input type="text" />
        </FieldContent>
      </Field>
      <FieldSeparator>Or</FieldSeparator>
      <Field>
        <FieldLabel>Email</FieldLabel>
        <FieldContent>
          <input type="email" />
        </FieldContent>
      </Field>
    </FieldSet>
  ),
}
