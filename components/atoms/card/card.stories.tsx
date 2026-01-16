import type { Meta, StoryObj } from '@storybook/react'
import { MoreVertical } from 'lucide-react'

import { Button } from '../button/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'

const meta: Meta<typeof Card> = {
  title: 'Components/UI/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Card>

/**
 * The basic card component with minimal content
 */
export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent className="pt-6">
        <p>Card with simple content</p>
      </CardContent>
    </Card>
  ),
}

/**
 * Card with header and title
 */
export const WithHeader: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is the main content of the card.</p>
      </CardContent>
    </Card>
  ),
}

/**
 * Card with header, title, and description
 */
export const WithDescription: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>This is a description of the card</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Main content goes here.</p>
      </CardContent>
    </Card>
  ),
}

/**
 * Card with action button in header
 */
export const WithAction: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Card with Action</CardTitle>
        <CardAction>
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Card content with action button in the header.</p>
      </CardContent>
    </Card>
  ),
}

/**
 * Complete card with all components
 */
export const Complete: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Complete Card</CardTitle>
        <CardDescription>All card components included</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon" aria-label="More options">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p>This card demonstrates all available components:</p>
          <ul className="list-inside list-disc space-y-1 text-sm">
            <li>Header with title and description</li>
            <li>Action button in header</li>
            <li>Main content area</li>
            <li>Footer with actions</li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  ),
}

/**
 * Card with only content section (minimal)
 */
export const Minimal: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent>
        <p>Just content, no header or footer</p>
      </CardContent>
    </Card>
  ),
}

/**
 * Card with custom styling
 */
export const Styled: Story = {
  render: () => (
    <Card className="w-96 border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="text-blue-900">Styled Card</CardTitle>
        <CardDescription className="text-blue-700">Custom styling applied</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-blue-800">This card has custom colors and styling.</p>
      </CardContent>
    </Card>
  ),
}

/**
 * Multiple cards in a grid layout
 */
export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>Card {i}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Content for card {i}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}

/**
 * Card with footer for actions
 */
export const WithFooter: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Confirm Action</CardTitle>
        <CardDescription>Do you want to proceed?</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This action cannot be undone.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </CardFooter>
    </Card>
  ),
}

/**
 * Card with rich content
 */
export const RichContent: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>User Profile</CardTitle>
        <CardDescription>View and manage your profile information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="mb-2 font-semibold">Personal Information</h4>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-medium">Name:</span> John Doe
            </p>
            <p>
              <span className="font-medium">Email:</span> john@example.com
            </p>
            <p>
              <span className="font-medium">Role:</span> Administrator
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Edit Profile</Button>
      </CardFooter>
    </Card>
  ),
}

/**
 * Card with border divider
 */
export const WithDivider: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader className="border-b">
        <CardTitle>Card with Divider</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Content below the divider</p>
      </CardContent>
      <CardFooter className="border-t">
        <Button variant="outline" className="w-full">
          Action
        </Button>
      </CardFooter>
    </Card>
  ),
}
