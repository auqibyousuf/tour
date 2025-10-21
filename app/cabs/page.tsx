'use client'

import { useState, useEffect } from 'react'
import { ServiceCard } from '@/components/molecules/ServiceCard'
import { SearchInput } from '@/components/molecules/SearchInput'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Car, MapPin, Filter, SortAsc, Navigation } from 'lucide-react'

interface Cab {
  _id: string
  driver: {
    name: string
    rating: number
  }
  vehicle: {
    make: string
    model: string
    year: number
    color: string
    type: 'sedan' | 'suv' | 'van' | 'luxury'
    capacity: number
  }
  location: {
    address: string
  }
  pricing: {
    baseFare: number
    perKmRate: number
    currency: string
  }
  averageRating: number
  totalReviews: number
  features: string[]
  images: string[]
}

export default function CabsPage() {
  const [cabs, setCabs] = useState<Cab[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    vehicleType: '',
    sortBy: 'rating'
  })
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null)

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }, [])

  useEffect(() => {
    if (userLocation) {
      fetchCabs()
    }
  }, [filters, userLocation])

  const fetchCabs = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()

      if (userLocation) {
        params.append('latitude', userLocation.latitude.toString())
        params.append('longitude', userLocation.longitude.toString())
        params.append('maxDistance', '10')
      }
      if (filters.vehicleType) params.append('type', filters.vehicleType)

      const response = await fetch(`/api/cabs?${params}`)
      const data = await response.json()
      setCabs(data.cabs || [])
    } catch (error) {
      console.error('Error fetching cabs:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCabs = cabs.filter(cab =>
    cab.driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cab.vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cab.vehicle.model.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getVehicleTypeLabel = (type: string) => {
    const labels = {
      sedan: 'Sedan',
      suv: 'SUV',
      van: 'Van',
      luxury: 'Luxury'
    }
    return labels[type as keyof typeof labels] || type
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-slate-900">Book Your Ride</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Find reliable transportation with professional drivers
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Filter className="h-5 w-5" />
                  <span>Filters</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <SearchInput
                    placeholder="Search drivers..."
                    value={searchQuery}
                    onChange={setSearchQuery}
                    showSearchButton={false}
                    showClearButton={true}
                    onClear={() => setSearchQuery('')}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Vehicle Type</label>
                  <Select
                    value={filters.vehicleType}
                    onValueChange={(value) => setFilters(prev => ({ ...prev, vehicleType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All types</SelectItem>
                      <SelectItem value="sedan">Sedan</SelectItem>
                      <SelectItem value="suv">SUV</SelectItem>
                      <SelectItem value="van">Van</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {userLocation && (
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2 text-green-700">
                      <Navigation className="h-4 w-4" />
                      <span className="text-sm font-medium">Location detected</span>
                    </div>
                    <p className="text-xs text-green-600 mt-1">
                      Showing cabs within 10km radius
                    </p>
                  </div>
                )}

                <Button
                  onClick={() => setFilters({ vehicleType: '', sortBy: 'rating' })}
                  variant="outline"
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Cabs List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-semibold">Available Cabs</h2>
                <Badge variant="secondary">{filteredCabs.length} found</Badge>
              </div>

              <div className="flex items-center space-x-2">
                <SortAsc className="h-4 w-4" />
                <Select
                  value={filters.sortBy}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, sortBy: value }))}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="name">Driver Name</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="aspect-video bg-slate-200 rounded-t-lg"></div>
                    <CardContent className="p-4 space-y-2">
                      <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCabs.map((cab) => (
                  <ServiceCard
                    key={cab._id}
                    title={`${cab.driver.name} - ${cab.vehicle.make} ${cab.vehicle.model}`}
                    description={`${cab.vehicle.year} ${cab.vehicle.color} ${getVehicleTypeLabel(cab.vehicle.type)} • ${cab.vehicle.capacity} seats`}
                    price={cab.pricing.baseFare}
                    rating={cab.averageRating}
                    location={cab.location.address}
                    image={cab.images[0]}
                    status="available"
                    onBook={() => console.log('Book cab:', cab._id)}
                    onViewDetails={() => console.log('View details:', cab._id)}
                  />
                ))}
              </div>
            )}

            {!loading && filteredCabs.length === 0 && (
              <div className="text-center py-12">
                <Car className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No cabs found</h3>
                <p className="text-slate-600">Try adjusting your search criteria or location</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
