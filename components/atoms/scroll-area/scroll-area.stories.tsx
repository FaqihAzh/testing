import type { Meta, StoryObj } from '@storybook/react'

import { Typography } from '@/components/atoms'

import { ScrollArea, ScrollBar } from './scroll-area'

const meta: Meta<typeof ScrollArea> = {
  title: 'Components/UI/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ScrollArea>

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-72 w-full rounded-md border">
      <div className="p-4">
        <Typography variant="h4" className="mb-4">
          Tags
        </Typography>
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="text-sm py-2 border-b">
            Tag {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}

export const VerticalScroll: Story = {
  render: () => (
    <ScrollArea className="h-[300px] w-[350px] rounded-md border p-4">
      <Typography variant="h3" className="mb-4">
        Long Content
      </Typography>
      {Array.from({ length: 30 }).map((_, i) => (
        <Typography key={i} variant="p" className="mb-3 text-text-muted">
          This is paragraph {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Typography>
      ))}
    </ScrollArea>
  ),
}

export const HorizontalScroll: Story = {
  render: () => (
    <ScrollArea className="w-full whitespace-nowrap rounded-md border">
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="h-32 w-32 flex items-center justify-center rounded-md bg-border-secondary text-text-secondary shrink-0"
          >
            Item {i + 1}
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const BothDirections: Story = {
  render: () => (
    <ScrollArea className="h-[400px] w-[500px] rounded-md border">
      <div className="p-4" style={{ width: '800px' }}>
        <Typography variant="h3" className="mb-4">
          Scroll Both Horizontally and Vertically
        </Typography>
        <div className="grid grid-cols-10 gap-4">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="h-20 w-20 flex items-center justify-center rounded-md bg-primary text-white text-xs"
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const ImageGallery: Story = {
  render: () => (
    <ScrollArea className="w-full rounded-md border">
      <div className="flex w-max space-x-4 p-4">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="shrink-0">
            <div className="h-48 w-48 rounded-md bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-semibold">
              Image {i + 1}
            </div>
            <Typography variant="smallText" className="mt-2 text-center">
              Photo {i + 1}
            </Typography>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const TagsList: Story = {
  render: () => (
    <ScrollArea className="h-48 w-full rounded-md border">
      <div className="p-4">
        <Typography variant="smallText" className="mb-3 block">
          Popular Tags
        </Typography>
        <div className="flex flex-wrap gap-2">
          {[
            'React',
            'TypeScript',
            'JavaScript',
            'Node.js',
            'Python',
            'Go',
            'Rust',
            'Java',
            'C++',
            'Swift',
            'Kotlin',
            'PHP',
            'Ruby',
            'Vue',
            'Angular',
            'Svelte',
            'Next.js',
            'Nuxt',
            'Gatsby',
            'Remix',
          ].map((tag) => (
            <Typography key={tag} variant="inlineCode">
              {tag}
            </Typography>
          ))}
        </div>
      </div>
    </ScrollArea>
  ),
}

export const CodeBlock: Story = {
  render: () => (
    <ScrollArea className="h-72 w-full rounded-md border">
      <div className="p-4 bg-secondary-background">
        <pre className="text-sm">
          <code>{`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const memoize = (fn) => {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache[key]) return cache[key];
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
};`}</code>
        </pre>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}

export const ChatMessages: Story = {
  render: () => (
    <ScrollArea className="h-96 w-full max-w-md rounded-md border">
      <div className="p-4 space-y-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={`flex ${i % 3 === 0 ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                i % 3 === 0 ? 'bg-primary text-white' : 'bg-border-secondary text-block-foreground'
              }`}
            >
              <Typography variant="smallText">
                This is message {i + 1}. Lorem ipsum dolor sit amet.
              </Typography>
              <Typography variant="muted" className="mt-1 block opacity-70">
                {new Date().toLocaleTimeString()}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
}
