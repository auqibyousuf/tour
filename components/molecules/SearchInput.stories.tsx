import type { Meta, StoryObj } from '@storybook/react'
import { SearchInput } from './SearchInput'
import { useState } from 'react'

const meta: Meta<typeof SearchInput> = {
  title: 'Molecules/SearchInput',
  component: SearchInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    showSearchButton: {
      control: { type: 'boolean' },
    },
    showClearButton: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Search...',
  },
}

export const WithSearchButton: Story = {
  args: {
    placeholder: 'Search destinations...',
    showSearchButton: true,
    showClearButton: true,
  },
}

export const WithoutButtons: Story = {
  args: {
    placeholder: 'Type to search...',
    showSearchButton: false,
    showClearButton: false,
  },
}

export const WithValue: Story = {
  render: () => {
    const [value, setValue] = useState('New York')
    return (
      <SearchInput
        placeholder="Search destinations..."
        value={value}
        onChange={setValue}
        onSearch={() => console.log('Searching for:', value)}
        onClear={() => setValue('')}
      />
    )
  },
}

export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState('')
    return (
      <div className="w-96">
        <SearchInput
          placeholder="Search hotels, destinations, activities..."
          value={value}
          onChange={setValue}
          onSearch={() => alert(`Searching for: ${value}`)}
          onClear={() => setValue('')}
        />
      </div>
    )
  },
}
