import type { Meta, StoryObj } from '@storybook/react'
import { ColumnDef } from '@tanstack/react-table'

import { Table } from './table'

interface User {
  id: string
  name: string
  email: string
  role: string
}

const columns: ColumnDef<User>[] = [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Email', accessorKey: 'email' },
  { header: 'Role', accessorKey: 'role' },
]

const data: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor' },
]

const meta: Meta<typeof Table> = {
  title: 'Components/UI/Table',
  component: Table,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="p-6 bg-[var(--color-bg-tertiary)] min-h-[400px]">
        <Story />
      </div>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof Table<User>>

export const Default: Story = {
  args: {
    data,
    columns,
    enableSorting: true,
    enablePagination: true,
  },
}

export const WithFiltering: Story = {
  args: {
    data,
    columns,
    enableFiltering: true,
    enableSorting: true,
  },
}

export const Empty: Story = {
  args: {
    data: [],
    columns,
    emptyMessage: 'Data tidak ditemukan di database CSMS',
  },
}

export const PaginatedManual: Story = {
  args: {
    data,
    columns,
    enablePagination: true,
    paginationInfo: {
      currentPage: 0,
      pageSize: 10,
      totalData: 100,
      totalPage: 10,
    },
    onPageChange: (page) => console.log('Pindah ke halaman:', page + 1),
  },
}
