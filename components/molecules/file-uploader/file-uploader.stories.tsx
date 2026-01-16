import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import { FileUploader, UploadedFile } from './file-uploader'

const meta: Meta<typeof FileUploader> = {
  title: 'Components/Form/FileUploader',
  component: FileUploader,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof FileUploader>

export const Default: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Upload Documents',
  },
}

export const WithLabel: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Profile Picture',
    helperText: 'Upload a photo for your profile',
  },
}

export const Multiple: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Upload Gallery',
    multiple: true,
    maxFiles: 5,
    helperText: 'You can upload up to 5 images',
  },
}

export const AcceptedTypes: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Upload Images Only',
    accept: 'image/*',
    helperText: 'Only image files are allowed',
  },
}

export const ButtonMode: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Attachment',
    mode: 'button',
    helperText: 'Click button to select file',
  },
}

export const Disabled: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Upload Disabled',
    disabled: true,
  },
}

export const WithError: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Upload Error',
    error: 'Failed to upload file. Please try again.',
  },
}

export const WithInitialFiles: Story = {
  render: (args) => <FileUploader {...args} />,
  args: {
    label: 'Existing Files',
    value: [
      {
        id: '1',
        file: new File(['dummy content'], 'document.pdf', { type: 'application/pdf' }),
        status: 'success',
      },
      {
        id: '2',
        file: new File(['dummy content'], 'image.png', { type: 'image/png' }),
        status: 'uploading',
        progress: 45,
      },
      {
        id: '3',
        file: new File(['dummy content'], 'error.txt', { type: 'text/plain' }),
        status: 'error',
        error: 'File too large',
      },
    ],
  },
}

export const Controlled: Story = {
  render: function ControlledStory() {
    const [files, setFiles] = useState<UploadedFile[]>([])

    return (
      <div className="space-y-4">
        <FileUploader
          label="Controlled Uploader"
          value={files}
          onChange={setFiles}
          multiple
          accept="image/*"
          helperText="Upload images (controlled state)"
        />
        <div className="p-4 bg-secondary rounded-md">
          <p className="text-sm font-medium">State Preview:</p>
          <pre className="text-xs mt-2 overflow-auto max-h-40">
            {JSON.stringify(
              files.map((f) => ({
                name: f.file.name,
                size: f.file.size,
                status: f.status,
              })),
              null,
              2,
            )}
          </pre>
        </div>
      </div>
    )
  },
}
