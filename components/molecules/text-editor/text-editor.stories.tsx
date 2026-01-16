import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'

import TextEditor from './text-editor'

const meta: Meta<typeof TextEditor> = {
  title: 'Components/UI/TextEditor',
  component: TextEditor,
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'content changed' },
  },
}

export default meta
type Story = StoryObj<typeof TextEditor>

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const EditorWithState = (args: any) => {
  const [content, setContent] = useState(args.value || '')

  return (
    <div className="w-full max-w-4xl p-4">
      <TextEditor
        {...args}
        value={content}
        onChange={(val) => {
          setContent(val)
          args.onChange?.(val)
        }}
      />

      {/* Debug Preview */}
      <div className="mt-4 p-4 bg-gray-100 rounded border">
        <p className="text-xs font-bold text-gray-500 mb-2">Output HTML:</p>
        <code className="text-xs break-all block">{content}</code>
      </div>
    </div>
  )
}

export const Default: Story = {
  render: (args) => <EditorWithState {...args} />,
  args: {
    value: '',
    placeholder: 'Ketik sesuatu disini...',
  },
}

export const WithInitialData: Story = {
  render: (args) => <EditorWithState {...args} />,
  args: {
    value:
      '<h2>Ini Judul</h2><p>Ini adalah paragraf dengan <strong>tebal</strong> dan <em>miring</em>.</p>',
    placeholder: 'Edit konten...',
  },
}

export const Disabled: Story = {
  render: (args) => <EditorWithState {...args} />,
  args: {
    value: '<p>Konten ini tidak bisa diedit (Read Only).</p>',
    disabled: true,
  },
}
