'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { Search, MapPin, Calendar, Users, Plane, Hotel, Car, Utensils } from 'lucide-react'

export function Hero() {
  const [searchType, setSearchType] = useState('destinations')

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Discover Your Next
              <br />
              <span className="text-5xl md:text-7xl lg:text-8xl">Adventure</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Explore amazing destinations, book hotels, cabs, and create unforgettable travel experiences
              with our comprehensive travel platform.
            </p>
          </div>

          {/* Search Section */}
          <Card className="max-w-4xl mx-auto shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Search Type Tabs */}
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    { id: 'destinations', label: 'Destinations', icon: MapPin },
                    { id: 'hotels', label: 'Hotels', icon: Hotel },
                    { id: 'cabs', label: 'Cabs', icon: Car },
                    { id: 'packages', label: 'Packages', icon: Plane },
                  ].map(({ id, label, icon: Icon }) => (
                    <Button
                      key={id}
                      variant={searchType === id ? 'default' : 'outline'}
                      onClick={() => setSearchType(id)}
                      className="flex items-center space-x-2"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </Button>
                  ))}
                </div>

                {/* Search Form */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <Input
                        placeholder="Where do you want to go?"
                        className="pl-10 h-12 text-lg"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="date"
                      className="pl-10 h-12 text-lg"
                    />
                  </div>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Select>
                      <SelectTrigger className="pl-10 h-12 text-lg">
                        <SelectValue placeholder="Guests" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Guest</SelectItem>
                        <SelectItem value="2">2 Guests</SelectItem>
                        <SelectItem value="3">3 Guests</SelectItem>
                        <SelectItem value="4">4 Guests</SelectItem>
                        <SelectItem value="5+">5+ Guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button size="lg" className="w-full md:w-auto px-8 py-3 text-lg">
                  <Search className="mr-2 h-5 w-5" />
                  Search Now
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { number: '10K+', label: 'Happy Travelers' },
              { number: '500+', label: 'Destinations' },
              { number: '50+', label: 'Countries' },
              { number: '24/7', label: 'Support' },
            ].map(({ number, label }, index) => (
              <div key={index} className="text-center space-y-2 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-2xl md:text-3xl font-bold text-primary">{number}</div>
                <div className="text-sm text-slate-600">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-pulse-slow">
          <div className="w-16 h-16 bg-blue-200 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-20 right-10 animate-pulse-slow" style={{ animationDelay: '1s' }}>
          <div className="w-20 h-20 bg-purple-200 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-1/2 left-5 animate-pulse-slow" style={{ animationDelay: '2s' }}>
          <div className="w-12 h-12 bg-pink-200 rounded-full opacity-60"></div>
        </div>
      </div>
    </section>
  )
}
