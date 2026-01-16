'use client'

import { useState } from 'react'

import { ArrowLeft } from 'lucide-react'

import { Button, Checkbox, Label, Separator } from '@/components/atoms'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/molecules'
import { cn } from '@/lib/utils'
import type { UserDataDetail } from '@/types/user'

interface UserDetailProps {
  data: UserDataDetail
  onBack: () => void
  onSaveCredentials: (credentialIds: string[]) => void
}

const DetailField = ({ label, value }: { label: string; value?: string | boolean }) => (
  <div className="space-y-2">
    <Label className="text-sm font-bold text-text-tertiary uppercase tracking-wider">{label}</Label>
    <div className="text-base font-medium">
      {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value || '-'}
    </div>
  </div>
)

export function UserDetail({ data, onBack, onSaveCredentials }: UserDetailProps) {
  const [activeTab, setActiveTab] = useState<'details' | 'credentials'>('details')
  const [selectedCredentials, setSelectedCredentials] = useState<Record<string, boolean>>(
    data.credentials.reduce(
      (acc, cred) => ({
        ...acc,
        [cred.id]: cred.is_assigned,
      }),
      {},
    ),
  )
  const [isSavingCredentials, setIsSavingCredentials] = useState(false)

  const handleCredentialChange = (credentialId: string) => {
    setSelectedCredentials((prev) => ({
      ...prev,
      [credentialId]: !prev[credentialId],
    }))
  }

  const handleSaveCredentials = () => {
    setIsSavingCredentials(true)
    const assignedCredentials = Object.entries(selectedCredentials)
      .filter(([, isSelected]) => isSelected)
      .map(([id]) => id)
    onSaveCredentials(assignedCredentials)
    setIsSavingCredentials(false)
  }

  const handleCancelCredentials = () => {
    setSelectedCredentials(
      data.credentials.reduce(
        (acc, cred) => ({
          ...acc,
          [cred.id]: cred.is_assigned,
        }),
        {},
      ),
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">{data.name}</h2>
          <p className="text-sm text-gray-600">
            {data.username} / {data.group_name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>
      </div>

      <div className="px-5 md:px-6 space-y-6">
        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as 'details' | 'credentials')}
        >
          <TabsList className="bg-transparent">
            <TabsTrigger
              value="details"
              className={cn(
                'px-4 py-2 text-sm font-bold rounded-none',
                activeTab === 'details'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-muted hover:text-text-primary',
              )}
            >
              Details
            </TabsTrigger>
            <TabsTrigger
              value="credentials"
              className={cn(
                'px-4 py-2 text-sm font-bold border-b-2 rounded-none',
                activeTab === 'credentials'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-muted hover:text-text-primary',
              )}
            >
              Credentials
            </TabsTrigger>
          </TabsList>

          {/* Details Tab */}
          <TabsContent value="details" className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                <DetailField label="Username" value={data.username} />
                <DetailField label="Name" value={data.name} />
                <DetailField label="Phone" value={data.no_hp} />
                <DetailField label="Status" value={data.is_active} />
                <DetailField label="Group" value={data.group_name} />
                <DetailField label="Unit" value={data.unit_name} />
                <DetailField label="Position" value={data.position} />
                <DetailField label="Last Login" value={data.last_login} />
              </div>
            </div>
          </TabsContent>

          {/* Credentials Tab */}
          <TabsContent value="credentials" className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="space-y-4">
                {data.credentials.length > 0 ? (
                  <>
                    <div className="space-y-3">
                      {data.credentials.map((credential) => (
                        <label
                          key={credential.id}
                          className="flex items-center gap-3 p-3 rounded-md cursor-pointer"
                        >
                          <Checkbox
                            checked={selectedCredentials[credential.id] || false}
                            onChange={() => handleCredentialChange(credential.id)}
                          />
                          <span className="text-sm font-medium">{credential.name}</span>
                        </label>
                      ))}
                    </div>

                    <Separator orientation="horizontal" />

                    <div className="flex gap-2">
                      <Button
                        onClick={handleSaveCredentials}
                        disabled={isSavingCredentials}
                        className="bg-primary hover:bg-primary-dark text-white"
                      >
                        Save
                      </Button>
                      <Button variant="secondary" size="sm" onClick={handleCancelCredentials}>
                        Cancel
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <p className="text-sm">No credentials available</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
