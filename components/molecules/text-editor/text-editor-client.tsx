'use client'

import { FC } from 'react'

import { CKEditor } from '@ckeditor/ckeditor5-react'
import {
  Autoformat,
  Base64UploadAdapter,
  BlockQuote,
  Bold,
  ClassicEditor,
  CloudServices,
  Essentials,
  EventInfo,
  Font,
  Heading,
  Indent,
  IndentBlock,
  Italic,
  Link,
  List,
  Mention,
  Paragraph,
  PasteFromOffice,
  SourceEditing,
  Table,
  TableColumnResize,
  TableToolbar,
  TextTransformation,
  Underline,
} from 'ckeditor5'
import 'ckeditor5/ckeditor5.css'

import { sanitizeHTML } from '@/lib'

interface TextEditorProps {
  value: string
  onChange: (data: string) => void
  disabled?: boolean
  placeholder?: string
}

const TextEditorClient: FC<TextEditorProps> = ({ onChange, value, disabled, placeholder }) => {
  return (
    <>
      <style jsx global>
        {`
          .ck-editor__editable {
            min-height: 200px;
            max-height: 600px;
          }
        `}
      </style>
      <CKEditor
        editor={ClassicEditor}
        disabled={disabled}
        data={value}
        config={{
          placeholder,
          licenseKey: 'GPL',
          plugins: [
            Autoformat,
            BlockQuote,
            Bold,
            CloudServices,
            Essentials,
            Heading,
            Base64UploadAdapter,
            Indent,
            IndentBlock,
            Italic,
            Link,
            Font,
            List,
            Mention,
            Paragraph,
            PasteFromOffice,
            Table,
            TableColumnResize,
            TableToolbar,
            TextTransformation,
            Underline,
            SourceEditing,
          ],

          toolbar: [
            'undo',
            'redo',
            '|',
            'heading',
            '|',
            'bold',
            'italic',
            'underline',
            '|',
            'link',
            'insertTable',
            'blockQuote',
            '|',
            'fontColor',
            'fontBackgroundColor',
            '|',
            'bulletedList',
            'numberedList',
            '|',
            'outdent',
            'indent',
            'sourceEditing',
          ],

          heading: {
            options: [
              {
                model: 'paragraph',
                title: 'Paragraph',
                class: 'ck-heading_paragraph',
              },
              {
                model: 'heading1',
                view: 'h1',
                title: 'Heading 1',
                class: 'ck-heading_heading1',
              },
              {
                model: 'heading2',
                view: 'h2',
                title: 'Heading 2',
                class: 'ck-heading_heading2',
              },
              {
                model: 'heading3',
                view: 'h3',
                title: 'Heading 3',
                class: 'ck-heading_heading3',
              },
              {
                model: 'heading4',
                view: 'h4',
                title: 'Heading 4',
                class: 'ck-heading_heading4',
              },
              {
                model: 'heading5',
                view: 'h5',
                title: 'Heading 5',
                class: 'ck-heading_heading5',
              },
              {
                model: 'heading6',
                view: 'h6',
                title: 'Heading 6',
                class: 'ck-heading_heading6',
              },
            ],
          },
          fontColor: {
            colors: [
              {
                color: 'hsl(0, 0%, 0%)',
                label: 'Black',
              },
              {
                color: 'hsl(0, 0%, 30%)',
                label: 'Dim grey',
              },
              {
                color: 'hsl(0, 0%, 60%)',
                label: 'Grey',
              },
              {
                color: 'hsl(0, 0%, 90%)',
                label: 'Light grey',
              },
              {
                color: 'hsl(0, 0%, 100%)',
                label: 'White',
                hasBorder: true,
              },
              {
                color: 'hsl(0, 0%, 100%)',
                label: 'White',
                hasBorder: true,
              },
              {
                color: 'hsl(0, 75%, 60%)',
                label: 'Red',
              },
              {
                color: 'hsl(30, 75%, 60%)',
                label: 'Orange',
              },
              {
                color: 'hsl(60, 75%, 60%)',
                label: 'Yellow',
              },
              {
                color: 'hsl(90, 75%, 60%)',
                label: 'Light green',
              },
              {
                color: 'hsl(120, 75%, 60%)',
                label: 'Green',
              },
            ],
          },
          fontBackgroundColor: {
            colors: [
              {
                color: 'hsl(0, 75%, 60%)',
                label: 'Red',
              },
              {
                color: 'hsl(30, 75%, 60%)',
                label: 'Orange',
              },
              {
                color: 'hsl(60, 75%, 60%)',
                label: 'Yellow',
              },
              {
                color: 'hsl(90, 75%, 60%)',
                label: 'Light green',
              },
              {
                color: 'hsl(120, 75%, 60%)',
                label: 'Green',
              },
              {
                color: 'hsl(0, 0%, 0%)',
                label: 'Black',
              },
              {
                color: 'hsl(0, 0%, 30%)',
                label: 'Dim grey',
              },
              {
                color: 'hsl(0, 0%, 60%)',
                label: 'Grey',
              },
              {
                color: 'hsl(0, 0%, 90%)',
                label: 'Light grey',
              },
            ],
          },
          link: {
            addTargetToExternalLinks: true,
            defaultProtocol: 'https://',
          },
          table: {
            contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells'],
          },
        }}
        onChange={(event: EventInfo<string, unknown>, editor: ClassicEditor) => {
          const data = editor.getData()
          const sanitized = sanitizeHTML(data)
          onChange(sanitized)
        }}
      />
    </>
  )
}

export default TextEditorClient
