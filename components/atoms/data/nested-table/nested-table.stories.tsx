import type { Meta, StoryObj } from '@storybook/react'
import { ColumnDef } from '@tanstack/react-table'

import { NestedTable } from './nested-table'

interface MockData {
  id: string
  name: string
  type: string
  status: string
  children?: MockData[]
}

const columns: ColumnDef<MockData>[] = [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Type', accessorKey: 'type' },
  { header: 'Status', accessorKey: 'status' },
]

const generateData = (idPrefix: string, count: number, depth: number): MockData[] => {
  if (depth < 0) return []
  return Array.from({ length: count }).map((_, i) => {
    const id = `${idPrefix}-${i + 1}`
    return {
      id,
      name: `Entity ${id}`,
      type: depth === 2 ? 'Category' : depth === 1 ? 'Sub-Unit' : 'Unit',
      status: i % 2 === 0 ? 'Active' : 'Inactive',
      children: generateData(id, count > 2 ? 3 : 0, depth - 1),
    }
  })
}

const largeNestedData = generateData('root', 10, 2)

const meta: Meta<typeof NestedTable> = {
  title: 'Components/UI/NestedTable',
  component: NestedTable,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="p-6 bg-gray-100 min-h-[600px]">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof NestedTable<MockData>>

export const Default: Story = {
  args: {
    title: 'Nested Entity Management',
    data: largeNestedData,
    columns,
    getSubRows: (row) => row.children,
    maxDepth: 3,
    pageSize: 5,
  },
}

export const SelectionDisabled: Story = {
  args: {
    title: 'Nested View (Selection Disabled)',
    data: largeNestedData,
    columns,
    getSubRows: (row) => row.children,
    enableRowSelection: false,
  },
}

export const FilteringDisabled: Story = {
  args: {
    title: 'Nested View (Filtering Disabled)',
    data: largeNestedData,
    columns,
    getSubRows: (row) => row.children,
    enableFiltering: false,
  },
}

export const DeepNesting: Story = {
  args: {
    title: 'Deeply Nested Structure',
    data: generateData('deep', 5, 4),
    columns,
    getSubRows: (row) => row.children,
    maxDepth: 5,
  },
}

export const Empty: Story = {
  args: {
    title: 'Empty State',
    data: [],
    columns,
    emptyMessage: 'No nested entries found.',
  },
}
