'use client'

import { FC } from 'react'

import dynamic from 'next/dynamic'

interface TextEditorProps {
  value: string
  onChange: (data: string) => void
  disabled?: boolean
  placeholder?: string
}

const TextEditorClient = dynamic(() => import('./text-editor-client'), {
  ssr: false,
  loading: () => <div className="h-[200px] w-full animate-pulse bg-gray-100 rounded-md" />,
})

const TextEditor: FC<TextEditorProps> = (props) => {
  return <TextEditorClient {...props} />
}

export default TextEditor
