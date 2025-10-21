'use client'

import { useState, useEffect } from 'react'
import { ServiceCard } from '@/components/molecules/ServiceCard'
import { SearchInput } from '@/components/molecules/SearchInput'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Star, Filter, SortAsc } from 'lucide-react'

interface Hotel {
  _id: string
  name: string
  description: string
  address: {
    city: string
    country: string
  }
  images: string[]
  starRating: number
  pricePerNight: number
  averageRating: number
  totalReviews: number
  amenities: string[]
}

export default function HotelsPage() {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    city: '',
    minPrice: '',
    maxPrice: '',
    starRating: '',
    sortBy: 'rating'
  })

  useEffect(() => {
    fetchHotels()
  }, [filters])

  const fetchHotels = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()

      if (filters.city) params.append('city', filters.city)
      if (filters.minPrice) params.append('minPrice', filters.minPrice)
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice)
      if (filters.starRating) params.append('starRating', filters.starRating)

      const response = await fetch(`/api/hotels?${params}`)
      const data = await response.json()
      setHotels(data.hotels || [])
    } catch (error) {
      console.error('Error fetching hotels:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredHotels = hotels.filter(hotel =>
    hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hotel.address.city.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-slate-900">Find Your Perfect Stay</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Discover amazing hotels and accommodations for your next adventure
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
                    placeholder="Search hotels..."
                    value={searchQuery}
                    onChange={setSearchQuery}
                    showSearchButton={false}
                    showClearButton={true}
                    onClear={() => setSearchQuery('')}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">City</label>
                  <SearchInput
                    placeholder="Enter city..."
                    value={filters.city}
                    onChange={(value) => setFilters(prev => ({ ...prev, city: value }))}
                    showSearchButton={false}
                    showClearButton={true}
                    onClear={() => setFilters(prev => ({ ...prev, city: '' }))}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Star Rating</label>
                  <Select
                    value={filters.starRating}
                    onValueChange={(value) => setFilters(prev => ({ ...prev, starRating: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Any rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Any rating</SelectItem>
                      <SelectItem value="5">5 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                      <SelectItem value="2">2 Stars</SelectItem>
                      <SelectItem value="1">1 Star</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Min Price</label>
                    <SearchInput
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(value) => setFilters(prev => ({ ...prev, minPrice: value }))}
                      showSearchButton={false}
                      showClearButton={false}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Max Price</label>
                    <SearchInput
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(value) => setFilters(prev => ({ ...prev, maxPrice: value }))}
                      showSearchButton={false}
                      showClearButton={false}
                    />
                  </div>
                </div>

                <Button
                  onClick={() => setFilters({ city: '', minPrice: '', maxPrice: '', starRating: '', sortBy: 'rating' })}
                  variant="outline"
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Hotels List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-semibold">Hotels</h2>
                <Badge variant="secondary">{filteredHotels.length} found</Badge>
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
                    <SelectItem value="name">Name</SelectItem>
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
                {filteredHotels.map((hotel) => (
                  <ServiceCard
                    key={hotel._id}
                    title={hotel.name}
                    description={hotel.description}
                    price={hotel.pricePerNight}
                    rating={hotel.averageRating}
                    location={`${hotel.address.city}, ${hotel.address.country}`}
                    image={hotel.images[0]}
                    status="available"
                    onBook={() => console.log('Book hotel:', hotel._id)}
                    onViewDetails={() => console.log('View details:', hotel._id)}
                  />
                ))}
              </div>
            )}

            {!loading && filteredHotels.length === 0 && (
              <div className="text-center py-12">
                <MapPin className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No hotels found</h3>
                <p className="text-slate-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
