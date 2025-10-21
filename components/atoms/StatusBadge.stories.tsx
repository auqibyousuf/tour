import type { Meta, StoryObj } from '@storybook/react'
import { StatusBadge } from './StatusBadge'

const meta: Meta<typeof StatusBadge> = {
  title: 'Atoms/StatusBadge',
  component: StatusBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: { type: 'select' },
      options: ['available', 'booked', 'pending', 'cancelled', 'confirmed'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Available: Story = {
  args: {
    status: 'available',
  },
}

export const Booked: Story = {
  args: {
    status: 'booked',
  },
}

export const Pending: Story = {
  args: {
    status: 'pending',
  },
}

export const Cancelled: Story = {
  args: {
    status: 'cancelled',
  },
}

export const Confirmed: Story = {
  args: {
    status: 'confirmed',
  },
}

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="available" />
      <StatusBadge status="booked" />
      <StatusBadge status="pending" />
      <StatusBadge status="cancelled" />
      <StatusBadge status="confirmed" />
    </div>
  ),
}
