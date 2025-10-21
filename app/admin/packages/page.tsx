'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Package, MapPin, Calendar, Users, DollarSign, Edit, Trash2, Eye, Clock } from 'lucide-react'

interface TravelPackage {
  id: string
  title: string
  description: string
  destination: string
  duration: number // in days
  price: number
  currency: string
  category: string
  difficulty: 'easy' | 'moderate' | 'challenging'
  maxParticipants: number
  status: 'active' | 'inactive' | 'draft'
  featured: boolean
  images: string[]
  itinerary: ItineraryDay[]
  inclusions: string[]
  exclusions: string[]
  requirements: string[]
  createdAt: string
  updatedAt: string
}

interface ItineraryDay {
  day: number
  title: string
  description: string
  activities: string[]
  meals: string[]
  accommodation: string
  transport: string
}

export default function TravelPackagesPage() {
  const [packages, setPackages] = useState<TravelPackage[]>([
    {
      id: '1',
      title: 'Bali Adventure Package',
      description: 'Explore the beautiful island of Bali with our comprehensive adventure package',
      destination: 'Bali, Indonesia',
      duration: 7,
      price: 1299,
      currency: 'USD',
      category: 'Adventure',
      difficulty: 'moderate',
      maxParticipants: 12,
      status: 'active',
      featured: true,
      images: ['/images/bali-1.jpg', '/images/bali-2.jpg'],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Bali',
          description: 'Welcome to the Island of Gods',
          activities: ['Airport pickup', 'Hotel check-in', 'Welcome dinner'],
          meals: ['Dinner'],
          accommodation: 'Luxury Resort in Ubud',
          transport: 'Private transfer'
        },
        {
          day: 2,
          title: 'Ubud Cultural Tour',
          description: 'Explore the cultural heart of Bali',
          activities: ['Temple visits', 'Traditional market', 'Rice terrace tour'],
          meals: ['Breakfast', 'Lunch'],
          accommodation: 'Luxury Resort in Ubud',
          transport: 'Private car with guide'
        }
      ],
      inclusions: ['Accommodation', 'All meals', 'Transport', 'Guide', 'Activities'],
      exclusions: ['International flights', 'Personal expenses', 'Travel insurance'],
      requirements: ['Valid passport', 'Travel insurance', 'Comfortable walking shoes'],
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20'
    },
    {
      id: '2',
      title: 'European Grand Tour',
      description: 'Visit the most beautiful cities in Europe',
      destination: 'Paris, Rome, Barcelona',
      duration: 14,
      price: 2499,
      currency: 'USD',
      category: 'Cultural',
      difficulty: 'easy',
      maxParticipants: 20,
      status: 'active',
      featured: false,
      images: ['/images/europe-1.jpg'],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Paris',
          description: 'Start your European adventure in the City of Light',
          activities: ['Airport pickup', 'Hotel check-in', 'City orientation'],
          meals: ['Welcome dinner'],
          accommodation: '4-star hotel in Paris',
          transport: 'Private transfer'
        }
      ],
      inclusions: ['Accommodation', 'Breakfast', 'City tours', 'Museum passes'],
      exclusions: ['Lunch and dinner', 'International flights', 'Personal expenses'],
      requirements: ['Schengen visa', 'Travel insurance', 'Comfortable shoes'],
      createdAt: '2024-02-01',
      updatedAt: '2024-02-05'
    }
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingPackage, setEditingPackage] = useState<TravelPackage | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  const handleAddPackage = (packageData: Partial<TravelPackage>) => {
    const newPackage: TravelPackage = {
      id: Date.now().toString(),
      title: packageData.title || '',
      description: packageData.description || '',
      destination: packageData.destination || '',
      duration: packageData.duration || 1,
      price: packageData.price || 0,
      currency: packageData.currency || 'USD',
      category: packageData.category || '',
      difficulty: packageData.difficulty || 'easy',
      maxParticipants: packageData.maxParticipants || 10,
      status: 'draft',
      featured: false,
      images: [],
      itinerary: [],
      inclusions: [],
      exclusions: [],
      requirements: [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }
    setPackages([...packages, newPackage])
    setIsAddDialogOpen(false)
  }

  const handleUpdatePackage = (packageData: Partial<TravelPackage>) => {
    if (!editingPackage) return

    setPackages(packages.map(pkg =>
      pkg.id === editingPackage.id
        ? { ...pkg, ...packageData, updatedAt: new Date().toISOString().split('T')[0] }
        : pkg
    ))
    setEditingPackage(null)
  }

  const handleDeletePackage = (packageId: string) => {
    setPackages(packages.filter(pkg => pkg.id !== packageId))
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      inactive: 'secondary',
      draft: 'outline'
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  const getDifficultyBadge = (difficulty: string) => {
    const colors = {
      easy: 'bg-green-100 text-green-800',
      moderate: 'bg-yellow-100 text-yellow-800',
      challenging: 'bg-red-100 text-red-800'
    }

    return (
      <Badge className={colors[difficulty as keyof typeof colors]}>
        {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
      </Badge>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Travel Packages</h1>
              <p className="text-slate-600">Manage travel packages and itineraries</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Package
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Travel Package</DialogTitle>
                </DialogHeader>
                <PackageForm onSubmit={handleAddPackage} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Packages</p>
                  <p className="text-2xl font-bold text-slate-900">{packages.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Active Packages</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {packages.filter(p => p.status === 'active').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Draft Packages</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {packages.filter(p => p.status === 'draft').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Avg. Price</p>
                  <p className="text-2xl font-bold text-slate-900">
                    ${Math.round(packages.reduce((sum, p) => sum + p.price, 0) / packages.length)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Packages Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Travel Packages</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Package</TableHead>
                  <TableHead>Destination</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {packages.map((pkg) => (
                  <TableRow key={pkg.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{pkg.title}</div>
                        <div className="text-sm text-slate-500 line-clamp-2">
                          {pkg.description}
                        </div>
                        <div className="flex items-center mt-1">
                          <Users className="h-3 w-3 mr-1" />
                          <span className="text-xs text-slate-500">
                            Max {pkg.maxParticipants} participants
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {pkg.destination}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {pkg.duration} days
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {pkg.currency} {pkg.price.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{pkg.category}</Badge>
                    </TableCell>
                    <TableCell>{getDifficultyBadge(pkg.difficulty)}</TableCell>
                    <TableCell>{getStatusBadge(pkg.status)}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingPackage(pkg)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(`/admin/packages/${pkg.id}`, '_blank')}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeletePackage(pkg.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Package Dialog */}
        {editingPackage && (
          <Dialog open={!!editingPackage} onOpenChange={() => setEditingPackage(null)}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Travel Package</DialogTitle>
              </DialogHeader>
              <PackageForm
                pkg={editingPackage}
                onSubmit={handleUpdatePackage}
                onCancel={() => setEditingPackage(null)}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

interface PackageFormProps {
  pkg?: TravelPackage
  onSubmit: (data: Partial<TravelPackage>) => void
  onCancel?: () => void
}

function PackageForm({ pkg, onSubmit, onCancel }: PackageFormProps) {
  const [formData, setFormData] = useState({
    title: pkg?.title || '',
    description: pkg?.description || '',
    destination: pkg?.destination || '',
    duration: pkg?.duration || 1,
    price: pkg?.price || 0,
    currency: pkg?.currency || 'USD',
    category: pkg?.category || '',
    difficulty: pkg?.difficulty || 'easy',
    maxParticipants: pkg?.maxParticipants || 10,
    status: pkg?.status || 'draft',
    featured: pkg?.featured || false
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="terms">Terms</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Package Title</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter package title"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Destination</label>
              <Input
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="Enter destination"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter package description"
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Duration (days)</label>
              <Input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                min="1"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Max Participants</label>
              <Input
                type="number"
                value={formData.maxParticipants}
                onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                min="1"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Category</label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="adventure">Adventure</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                  <SelectItem value="relaxation">Relaxation</SelectItem>
                  <SelectItem value="luxury">Luxury</SelectItem>
                  <SelectItem value="budget">Budget</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Price</label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                placeholder="Enter price"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Currency</label>
              <Select
                value={formData.currency}
                onValueChange={(value) => setFormData({ ...formData, currency: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                  <SelectItem value="INR">INR</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Difficulty Level</label>
              <Select
                value={formData.difficulty}
                onValueChange={(value) => setFormData({ ...formData, difficulty: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="challenging">Challenging</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Status</label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="itinerary" className="space-y-4">
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Itinerary Management</h3>
            <p className="text-slate-600">Detailed itinerary builder will be available in the full version</p>
            <Button type="button" variant="outline" className="mt-4">
              <Plus className="h-4 w-4 mr-2" />
              Add Day
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="terms" className="space-y-4">
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Terms & Conditions</h3>
            <p className="text-slate-600">Inclusions, exclusions, and requirements management will be available in the full version</p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end space-x-2 pt-4 border-t">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">
          {pkg ? 'Update Package' : 'Create Package'}
        </Button>
      </div>
    </form>
  )
}
