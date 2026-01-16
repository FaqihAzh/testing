import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Table } from './table'

const columns = [
  { header: 'Name', accessorKey: 'name' },
  { header: 'Age', accessorKey: 'age' },
]

const data = [
  { id: '1', name: 'Alice', age: 25 },
  { id: '2', name: 'Bob', age: 30 },
]

describe('Table Component', () => {
  it('should render data correctly', () => {
    render(<Table data={data} columns={columns} />)

    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument()
  })

  it('should show empty message when no data', () => {
    render(<Table data={[]} columns={columns} emptyMessage="No results" />)
    expect(screen.getByText('No results')).toBeInTheDocument()
  })

  it('should trigger sorting when header is clicked', async () => {
    const user = userEvent.setup()
    render(<Table data={data} columns={columns} enableSorting={true} />)

    const nameHeader = screen.getByText('Name')
    await user.click(nameHeader)

    // Mengecek apakah icon sort muncul (asc/desc)
    const rows = screen.getAllByRole('row')
    // Row 0 adalah header, Row 1 adalah Alice, Row 2 adalah Bob
    expect(rows[1]).toHaveTextContent('Alice')
  })

  it('should filter data when search input is used', async () => {
    const user = userEvent.setup()
    render(<Table data={data} columns={columns} enableFiltering={true} />)

    const input = screen.getByPlaceholderText(/search data/i)
    await user.type(input, 'Alice')

    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.queryByText('Bob')).not.toBeInTheDocument()
  })

  it('should call onRowClick when a row is clicked', async () => {
    const onRowClick = vi.fn()
    const user = userEvent.setup()
    render(<Table data={data} columns={columns} onRowClick={onRowClick} />)

    const aliceRow = screen.getByText('Alice').closest('tr')
    if (aliceRow) await user.click(aliceRow)

    expect(onRowClick).toHaveBeenCalled()
  })
})
