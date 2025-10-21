import type { Meta, StoryObj } from '@storybook/react'
import { ServiceCard } from './ServiceCard'

const meta: Meta<typeof ServiceCard> = {
  title: 'Molecules/ServiceCard',
  component: ServiceCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const HotelCard: Story = {
  args: {
    title: 'Grand Hotel Plaza',
    description: 'Luxurious 5-star hotel in the heart of downtown with stunning city views and world-class amenities.',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    location: 'Downtown, New York',
    duration: '2 nights',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    onBook: () => console.log('Booking hotel'),
    onViewDetails: () => console.log('Viewing hotel details'),
  },
}

export const CabCard: Story = {
  args: {
    title: 'Premium Sedan Service',
    description: 'Comfortable and reliable transportation with professional drivers and modern vehicles.',
    price: 45,
    rating: 4.9,
    location: 'Airport to Downtown',
    duration: '30 minutes',
    status: 'available',
    onBook: () => console.log('Booking cab'),
    onViewDetails: () => console.log('Viewing cab details'),
  },
}

export const BookedService: Story = {
  args: {
    title: 'City Tour Package',
    description: 'Comprehensive city tour including all major attractions and landmarks.',
    price: 89,
    rating: 4.7,
    location: 'City Center',
    duration: '4 hours',
    status: 'booked',
    onBook: () => console.log('Booking tour'),
    onViewDetails: () => console.log('Viewing tour details'),
  },
}

export const PendingService: Story = {
  args: {
    title: 'Adventure Hiking Tour',
    description: 'Exciting hiking adventure through scenic mountain trails and natural landscapes.',
    price: 75,
    rating: 4.6,
    location: 'Mountain Range',
    duration: '6 hours',
    status: 'pending',
    onBook: () => console.log('Booking hiking tour'),
    onViewDetails: () => console.log('Viewing hiking tour details'),
  },
}

export const CancelledService: Story = {
  args: {
    title: 'Spa Retreat Package',
    description: 'Relaxing spa experience with massage, facial, and wellness treatments.',
    price: 199,
    originalPrice: 249,
    rating: 4.9,
    location: 'Wellness Center',
    duration: '3 hours',
    status: 'cancelled',
    onBook: () => console.log('Booking spa'),
    onViewDetails: () => console.log('Viewing spa details'),
  },
}

export const WithoutImage: Story = {
  args: {
    title: 'Airport Transfer',
    description: 'Reliable airport transfer service with flight tracking and flexible scheduling.',
    price: 35,
    rating: 4.8,
    location: 'Airport',
    duration: '45 minutes',
    status: 'available',
    onBook: () => console.log('Booking transfer'),
    onViewDetails: () => console.log('Viewing transfer details'),
  },
}

export const AllStatuses: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      <ServiceCard
        title="Available Service"
        description="This service is available for booking."
        price={99}
        status="available"
        onBook={() => console.log('Booking available service')}
        onViewDetails={() => console.log('Viewing available service')}
      />
      <ServiceCard
        title="Booked Service"
        description="This service has been booked."
        price={149}
        status="booked"
        onBook={() => console.log('Booking booked service')}
        onViewDetails={() => console.log('Viewing booked service')}
      />
      <ServiceCard
        title="Pending Service"
        description="This service is pending confirmation."
        price={79}
        status="pending"
        onBook={() => console.log('Booking pending service')}
        onViewDetails={() => console.log('Viewing pending service')}
      />
      <ServiceCard
        title="Cancelled Service"
        description="This service has been cancelled."
        price={199}
        status="cancelled"
        onBook={() => console.log('Booking cancelled service')}
        onViewDetails={() => console.log('Viewing cancelled service')}
      />
      <ServiceCard
        title="Confirmed Service"
        description="This service has been confirmed."
        price={129}
        status="confirmed"
        onBook={() => console.log('Booking confirmed service')}
        onViewDetails={() => console.log('Viewing confirmed service')}
      />
    </div>
  ),
}
