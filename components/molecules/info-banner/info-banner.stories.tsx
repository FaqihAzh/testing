import type { Meta, StoryObj } from '@storybook/react'

import { InfoBanner } from '@/components/molecules'

const meta: Meta<typeof InfoBanner> = {
  title: 'Components/UI/InfoBanner',
  component: InfoBanner,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'The title displayed at the top of the banner',
    },
    children: {
      control: 'text',
      description: 'The main content/message of the banner',
    },
  },
}

export default meta
type Story = StoryObj<typeof InfoBanner>

export const Default: Story = {
  args: {
    children: 'Pastikan semua data kategori risiko sudah diisi dengan benar sebelum disimpan.',
  },
}

export const CustomTitle: Story = {
  args: {
    title: 'Tips Pengisian',
    children:
      'Gunakan rentang nilai yang tidak tumpang tindih antara satu kategori dengan kategori lainnya.',
  },
}

export const LongContent: Story = {
  args: {
    title: 'Kebijakan Privasi',
    children: (
      <ul className="list-disc ml-4 space-y-1">
        <li>Data akan disimpan selama 2 tahun sesuai regulasi.</li>
        <li>Hanya pihak berwenang yang dapat mengubah data master ini.</li>
        <li>Setiap perubahan akan dicatat dalam log audit sistem.</li>
      </ul>
    ),
  },
}
