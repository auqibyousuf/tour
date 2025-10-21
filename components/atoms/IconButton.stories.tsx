import type { Meta, StoryObj } from '@storybook/react'
import { IconButton } from './IconButton'
import { Search, Heart, Star, MapPin } from 'lucide-react'

const meta: Meta<typeof IconButton> = {
  title: 'Atoms/IconButton',
  component: IconButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    icon: Search,
    'aria-label': 'Search',
  },
}

export const WithHeart: Story = {
  args: {
    icon: Heart,
    'aria-label': 'Add to favorites',
    variant: 'ghost',
  },
}

export const WithStar: Story = {
  args: {
    icon: Star,
    'aria-label': 'Rate',
    variant: 'outline',
  },
}

export const WithMapPin: Story = {
  args: {
    icon: MapPin,
    'aria-label': 'Location',
    variant: 'secondary',
  },
}

export const Large: Story = {
  args: {
    icon: Search,
    'aria-label': 'Search',
    size: 'lg',
  },
}

export const Small: Story = {
  args: {
    icon: Search,
    'aria-label': 'Search',
    size: 'sm',
  },
}
