import { FeatureCard } from '@/components/molecules/FeatureCard'
import { MapPin, Hotel, Car, Utensils, Shield, Headphones } from 'lucide-react'

const features = [
  {
    icon: MapPin,
    title: 'Discover Destinations',
    description: 'Explore thousands of amazing destinations worldwide with detailed information and local insights.'
  },
  {
    icon: Hotel,
    title: 'Hotel Booking',
    description: 'Find and book the perfect accommodation with our extensive network of verified hotels and resorts.'
  },
  {
    icon: Car,
    title: 'Cab Services',
    description: 'Reliable transportation services with real-time tracking and professional drivers.'
  },
  {
    icon: Utensils,
    title: 'Local Experiences',
    description: 'Discover authentic local experiences, restaurants, and cultural activities.'
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Safe and secure payment processing with multiple payment options and fraud protection.'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to help you with any questions or issues.'
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Why Choose TourApp?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            We provide everything you need for a perfect travel experience,
            from planning to booking to support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
