import type { Meta, StoryObj } from '@storybook/react'
import { PriceDisplay } from './PriceDisplay'

const meta: Meta<typeof PriceDisplay> = {
  title: 'Atoms/PriceDisplay',
  component: PriceDisplay,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    currency: {
      control: { type: 'text' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    amount: 99.99,
  },
}

export const WithOriginalPrice: Story = {
  args: {
    amount: 79.99,
    originalAmount: 99.99,
  },
}

export const WithPeriod: Story = {
  args: {
    amount: 150,
    period: 'night',
  },
}

export const WithOriginalPriceAndPeriod: Story = {
  args: {
    amount: 120,
    originalAmount: 180,
    period: 'night',
  },
}

export const Small: Story = {
  args: {
    amount: 25.50,
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    amount: 299.99,
    size: 'lg',
  },
}

export const DifferentCurrency: Story = {
  args: {
    amount: 1500,
    currency: 'EUR',
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <PriceDisplay amount={25.50} size="sm" />
      <PriceDisplay amount={99.99} size="md" />
      <PriceDisplay amount={299.99} size="lg" />
    </div>
  ),
}
