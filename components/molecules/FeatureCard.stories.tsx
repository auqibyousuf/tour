import type { Meta, StoryObj } from '@storybook/react'
import { FeatureCard } from './FeatureCard'
import { MapPin, Hotel, Car, Package, Calendar, Users, Star } from 'lucide-react'

const meta: Meta<typeof FeatureCard> = {
  title: 'Molecules/FeatureCard',
  component: FeatureCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    icon: MapPin,
    title: 'Explore Destinations',
    description: 'Discover amazing places around the world with our curated selection of destinations.',
  },
}

export const HotelBooking: Story = {
  args: {
    icon: Hotel,
    title: 'Hotel Booking',
    description: 'Find and book the perfect accommodation for your stay with our extensive hotel network.',
  },
}

export const CabService: Story = {
  args: {
    icon: Car,
    title: 'Cab Service',
    description: 'Book reliable transportation with our network of verified drivers and vehicles.',
  },
}

export const TravelPackages: Story = {
  args: {
    icon: Package,
    title: 'Travel Packages',
    description: 'Choose from our carefully crafted travel packages for a hassle-free vacation experience.',
  },
}

export const BookingManagement: Story = {
  args: {
    icon: Calendar,
    title: 'Easy Booking',
    description: 'Manage all your bookings in one place with our intuitive booking management system.',
  },
}

export const GroupTravel: Story = {
  args: {
    icon: Users,
    title: 'Group Travel',
    description: 'Plan and book group trips with special discounts and group management features.',
  },
}

export const Reviews: Story = {
  args: {
    icon: Star,
    title: 'Verified Reviews',
    description: 'Read authentic reviews from fellow travelers to make informed decisions.',
  },
}

export const AllFeatures: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      <FeatureCard
        icon={MapPin}
        title="Explore Destinations"
        description="Discover amazing places around the world with our curated selection of destinations."
      />
      <FeatureCard
        icon={Hotel}
        title="Hotel Booking"
        description="Find and book the perfect accommodation for your stay with our extensive hotel network."
      />
      <FeatureCard
        icon={Car}
        title="Cab Service"
        description="Book reliable transportation with our network of verified drivers and vehicles."
      />
      <FeatureCard
        icon={Package}
        title="Travel Packages"
        description="Choose from our carefully crafted travel packages for a hassle-free vacation experience."
      />
      <FeatureCard
        icon={Calendar}
        title="Easy Booking"
        description="Manage all your bookings in one place with our intuitive booking management system."
      />
      <FeatureCard
        icon={Users}
        title="Group Travel"
        description="Plan and book group trips with special discounts and group management features."
      />
    </div>
  ),
}
