import { ColumnDef } from '@tanstack/react-table'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { NestedTable } from './nested-table'

interface MockData {
  id: string
  name: string
  children?: MockData[]
}

const columns: ColumnDef<MockData>[] = [{ header: 'Name', accessorKey: 'name' }]

const data: MockData[] = [
  {
    id: '1',
    name: 'Parent 1',
    children: [
      { id: '1-1', name: 'Child 1-1', children: [] },
      { id: '1-2', name: 'Child 1-2', children: [] },
    ],
  },
  {
    id: '2',
    name: 'Parent 2',
    children: [],
  },
]

describe('NestedTable Component', () => {
  it('renders correctly', () => {
    render(<NestedTable data={data} columns={columns} getSubRows={(row) => row.children} />)
    expect(screen.getByText('Parent 1')).toBeInTheDocument()
    expect(screen.getByText('Parent 2')).toBeInTheDocument()
  })

  it('expands rows to show children', async () => {
    render(<NestedTable data={data} columns={columns} getSubRows={(row) => row.children} />)

    expect(screen.queryByText('Child 1-1')).not.toBeInTheDocument()

    const expandButtons = screen.getAllByRole('button')
    fireEvent.click(expandButtons[0])

    expect(screen.getByText('Child 1-1')).toBeInTheDocument()
    expect(screen.getByText('Child 1-2')).toBeInTheDocument()
  })

  it('filters data within levels', async () => {
    render(<NestedTable data={data} columns={columns} getSubRows={(row) => row.children} />)

    const searchInput = screen.getByPlaceholderText(/search level/i)
    fireEvent.change(searchInput, { target: { value: 'Parent 1' } })

    expect(screen.getByText('Parent 1')).toBeInTheDocument()
    expect(screen.queryByText('Parent 2')).not.toBeInTheDocument()
  })

  it('calls onRowSelectionChange when selection changes', async () => {
    const onRowSelectionChange = vi.fn()
    render(
      <NestedTable
        data={data}
        columns={columns}
        getSubRows={(row) => row.children}
        onRowSelectionChange={onRowSelectionChange}
      />,
    )

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(onRowSelectionChange).toHaveBeenCalled()
  })
})
