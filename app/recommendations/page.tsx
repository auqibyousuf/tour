'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Heart, Star, MapPin, Clock, Users, DollarSign, Filter } from 'lucide-react'

interface Recommendation {
  id: string
  title: string
  type: 'hotel' | 'restaurant' | 'attraction' | 'activity'
  rating: number
  price: number
  location: string
  image: string
  description: string
  tags: string[]
  isLiked: boolean
}

const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    title: 'Grand Hotel Plaza',
    type: 'hotel',
    rating: 4.8,
    price: 299,
    location: 'Downtown, New York',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
    description: 'Luxurious hotel in the heart of downtown with stunning city views and world-class amenities.',
    tags: ['Luxury', 'Downtown', 'City Views'],
    isLiked: false
  },
  {
    id: '2',
    title: 'Bella Vista Restaurant',
    type: 'restaurant',
    rating: 4.6,
    price: 85,
    location: 'Little Italy, New York',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    description: 'Authentic Italian cuisine with a romantic atmosphere and excellent wine selection.',
    tags: ['Italian', 'Romantic', 'Fine Dining'],
    isLiked: true
  },
  {
    id: '3',
    title: 'Central Park Walking Tour',
    type: 'activity',
    rating: 4.9,
    price: 45,
    location: 'Central Park, New York',
    image: 'https://images.unsplash.com/photo-1494522358652-f8e14a3a4d0c?w=400',
    description: 'Guided walking tour through the most beautiful parts of Central Park with a local expert.',
    tags: ['Outdoor', 'Guided Tour', 'Nature'],
    isLiked: false
  },
  {
    id: '4',
    title: 'Metropolitan Museum of Art',
    type: 'attraction',
    rating: 4.7,
    price: 25,
    location: 'Upper East Side, New York',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400',
    description: 'World-renowned art museum featuring collections spanning 5,000 years of world culture.',
    tags: ['Museum', 'Art', 'Culture'],
    isLiked: true
  }
]

const getTypeConfig = (type: string) => {
  switch (type) {
    case 'hotel':
      return { color: 'bg-blue-100 text-blue-800', icon: '🏨' }
    case 'restaurant':
      return { color: 'bg-green-100 text-green-800', icon: '🍽️' }
    case 'attraction':
      return { color: 'bg-purple-100 text-purple-800', icon: '🎭' }
    case 'activity':
      return { color: 'bg-orange-100 text-orange-800', icon: '🎯' }
    default:
      return { color: 'bg-gray-100 text-gray-800', icon: '📍' }
  }
}

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>(mockRecommendations)
  const [filters, setFilters] = useState({
    types: ['hotel', 'restaurant', 'attraction', 'activity'],
    priceRange: [0, 500],
    rating: 0,
    showLikedOnly: false
  })

  const toggleLike = (id: string) => {
    setRecommendations(prev =>
      prev.map(rec =>
        rec.id === id ? { ...rec, isLiked: !rec.isLiked } : rec
      )
    )
  }

  const filteredRecommendations = recommendations.filter(rec => {
    if (filters.showLikedOnly && !rec.isLiked) return false
    if (!filters.types.includes(rec.type)) return false
    if (rec.price < filters.priceRange[0] || rec.price > filters.priceRange[1]) return false
    if (rec.rating < filters.rating) return false
    return true
  })

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-slate-900">Personal Recommendations</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Discover personalized suggestions based on your preferences and travel history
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
              <CardContent className="space-y-6">
                {/* Type Filter */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Type</Label>
                  <div className="space-y-2">
                    {[
                      { value: 'hotel', label: 'Hotels', icon: '🏨' },
                      { value: 'restaurant', label: 'Restaurants', icon: '🍽️' },
                      { value: 'attraction', label: 'Attractions', icon: '🎭' },
                      { value: 'activity', label: 'Activities', icon: '🎯' }
                    ].map((type) => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={type.value}
                          checked={filters.types.includes(type.value)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFilters(prev => ({
                                ...prev,
                                types: [...prev.types, type.value]
                              }))
                            } else {
                              setFilters(prev => ({
                                ...prev,
                                types: prev.types.filter(t => t !== type.value)
                              }))
                            }
                          }}
                        />
                        <Label htmlFor={type.value} className="flex items-center space-x-2">
                          <span>{type.icon}</span>
                          <span>{type.label}</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Price Range</Label>
                  <div className="space-y-2">
                    <Slider
                      value={filters.priceRange}
                      onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value }))}
                      max={500}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${filters.priceRange[0]}</span>
                      <span>${filters.priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Minimum Rating</Label>
                  <RadioGroup
                    value={filters.rating.toString()}
                    onValueChange={(value) => setFilters(prev => ({ ...prev, rating: parseInt(value) }))}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="0" id="rating-0" />
                      <Label htmlFor="rating-0">Any rating</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3" id="rating-3" />
                      <Label htmlFor="rating-3">3+ stars</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4" id="rating-4" />
                      <Label htmlFor="rating-4">4+ stars</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4.5" id="rating-4.5" />
                      <Label htmlFor="rating-4.5">4.5+ stars</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Show Liked Only */}
                <div className="flex items-center space-x-2">
                  <Switch
                    id="liked-only"
                    checked={filters.showLikedOnly}
                    onCheckedChange={(checked) => setFilters(prev => ({ ...prev, showLikedOnly: checked }))}
                  />
                  <Label htmlFor="liked-only">Show liked only</Label>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setFilters({
                    types: ['hotel', 'restaurant', 'attraction', 'activity'],
                    priceRange: [0, 500],
                    rating: 0,
                    showLikedOnly: false
                  })}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Recommended for You</h2>
              <Badge variant="secondary">{filteredRecommendations.length} found</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredRecommendations.map((rec) => {
                const typeConfig = getTypeConfig(rec.type)

                return (
                  <Card key={rec.id} className="group hover:shadow-lg transition-all duration-300">
                    <div className="aspect-video overflow-hidden rounded-t-lg">
                      <img
                        src={rec.image}
                        alt={rec.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-lg">{typeConfig.icon}</span>
                              <Badge className={typeConfig.color}>
                                {rec.type.charAt(0).toUpperCase() + rec.type.slice(1)}
                              </Badge>
                            </div>
                            <h3 className="text-xl font-semibold">{rec.title}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">{rec.location}</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleLike(rec.id)}
                            className={rec.isLiked ? 'text-red-500' : 'text-gray-400'}
                          >
                            <Heart className={`h-5 w-5 ${rec.isLiked ? 'fill-current' : ''}`} />
                          </Button>
                        </div>

                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {rec.description}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{rec.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span className="font-semibold">${rec.price}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {rec.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex space-x-2">
                          <Button variant="outline" className="flex-1">
                            View Details
                          </Button>
                          <Button className="flex-1">
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredRecommendations.length === 0 && (
              <div className="text-center py-12">
                <Heart className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No recommendations found</h3>
                <p className="text-slate-600">Try adjusting your filters to see more suggestions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
