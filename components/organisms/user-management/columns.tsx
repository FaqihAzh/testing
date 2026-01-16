import { ColumnDef } from '@tanstack/react-table'
import { Check, Cross } from 'lucide-react'

import { CellActions } from '@/components/molecules'
import { UserData } from '@/types/user'

export const userColumns = (
  onEdit: (id: string) => void,
  onView: (id: string) => void,
): ColumnDef<UserData>[] => [
  {
    accessorKey: 'username',
    header: 'Username',
  },
  {
    accessorKey: 'name',
    header: 'Nama',
  },
  {
    accessorKey: 'is_active',
    header: 'Active',
    cell: ({ row }) => (
      <div className="items-center">
        {row.original.is_active === true ? (
          <Check className="text-success size-4" />
        ) : (
          <Cross className="text-error size-4" />
        )}
      </div>
    ),
  },
  {
    accessorKey: 'group_name',
    header: 'Group',
  },
  {
    accessorKey: 'unit_name',
    header: 'Unit',
  },
  {
    accessorKey: 'position',
    header: 'Jabatan',
  },
  {
    accessorKey: 'last_login',
    header: 'Terakhir Login',
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <CellActions
        data={row.original}
        onEdit={() => onEdit(row.original.id)}
        onView={() => onView(row.original.id)}
        showView
      />
    ),
  },
]
