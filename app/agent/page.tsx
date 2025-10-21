'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Plus,
  Package,
  Users,
  Calendar,
  DollarSign,
  MapPin,
  Clock,
  Star,
  Edit,
  Eye,
  Trash2,
  BarChart3,
  Settings
} from 'lucide-react'

interface AgentPackage {
  id: string
  title: string
  destination: string
  duration: number
  price: number
  currency: string
  status: 'active' | 'inactive' | 'draft'
  bookings: number
  rating: number
  createdAt: string
}

interface Booking {
  id: string
  customerName: string
  packageTitle: string
  destination: string
  startDate: string
  endDate: string
  participants: number
  totalAmount: number
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: string
}

export default function AgentDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const [packages, setPackages] = useState<AgentPackage[]>([
    {
      id: '1',
      title: 'Bali Adventure Package',
      destination: 'Bali, Indonesia',
      duration: 7,
      price: 1299,
      currency: 'USD',
      status: 'active',
      bookings: 12,
      rating: 4.8,
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      title: 'European Grand Tour',
      destination: 'Paris, Rome, Barcelona',
      duration: 14,
      price: 2499,
      currency: 'USD',
      status: 'active',
      bookings: 8,
      rating: 4.6,
      createdAt: '2024-02-01'
    },
    {
      id: '3',
      title: 'Mountain Trekking Nepal',
      destination: 'Kathmandu, Nepal',
      duration: 10,
      price: 899,
      currency: 'USD',
      status: 'draft',
      bookings: 0,
      rating: 0,
      createdAt: '2024-03-10'
    }
  ])

  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: '1',
      customerName: 'John Smith',
      packageTitle: 'Bali Adventure Package',
      destination: 'Bali, Indonesia',
      startDate: '2024-04-15',
      endDate: '2024-04-22',
      participants: 2,
      totalAmount: 2598,
      status: 'confirmed',
      createdAt: '2024-03-01'
    },
    {
      id: '2',
      customerName: 'Sarah Johnson',
      packageTitle: 'European Grand Tour',
      destination: 'Paris, Rome, Barcelona',
      startDate: '2024-05-20',
      endDate: '2024-06-03',
      participants: 4,
      totalAmount: 9996,
      status: 'pending',
      createdAt: '2024-03-05'
    },
    {
      id: '3',
      customerName: 'Mike Wilson',
      packageTitle: 'Bali Adventure Package',
      destination: 'Bali, Indonesia',
      startDate: '2024-06-10',
      endDate: '2024-06-17',
      participants: 1,
      totalAmount: 1299,
      status: 'confirmed',
      createdAt: '2024-03-08'
    }
  ])

  const stats = [
    { title: 'Total Packages', value: packages.length, icon: Package, change: '+2' },
    { title: 'Active Bookings', value: bookings.filter(b => b.status === 'confirmed').length, icon: Calendar, change: '+5' },
    { title: 'Total Revenue', value: `$${bookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.totalAmount, 0).toLocaleString()}`, icon: DollarSign, change: '+12%' },
    { title: 'Avg. Rating', value: '4.7', icon: Star, change: '+0.2' }
  ]

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      inactive: 'secondary',
      draft: 'outline',
      confirmed: 'default',
      pending: 'outline',
      cancelled: 'destructive'
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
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
              <h1 className="text-3xl font-bold text-slate-900">Agent Dashboard</h1>
              <p className="text-slate-600">Manage your travel packages and bookings</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="px-3 py-1">
                Travel Agent
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change} from last month</p>
                  </div>
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="packages">My Packages</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: 'New booking received', time: '2 hours ago', type: 'booking' },
                      { action: 'Package updated', time: '4 hours ago', type: 'package' },
                      { action: 'Customer review received', time: '6 hours ago', type: 'review' },
                      { action: 'New package created', time: '1 day ago', type: 'package' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50">
                        <div className={`h-2 w-2 rounded-full ${
                          item.type === 'booking' ? 'bg-green-500' :
                          item.type === 'package' ? 'bg-blue-500' : 'bg-yellow-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.action}</p>
                          <p className="text-xs text-slate-500">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Package
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    View Bookings
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    Account Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Packages Tab */}
          <TabsContent value="packages" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">My Packages</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Package
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <Card key={pkg.id}>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{pkg.title}</h3>
                          <p className="text-sm text-slate-600 flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {pkg.destination}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {pkg.duration} days
                          </p>
                        </div>
                        {getStatusBadge(pkg.status)}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400" />
                          <span className="text-sm font-medium">{pkg.rating}</span>
                        </div>
                        <span className="font-semibold">
                          {pkg.currency} {pkg.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm text-slate-600">
                        <span>{pkg.bookings} bookings</span>
                        <span>Created {new Date(pkg.createdAt).toLocaleDateString()}</span>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Recent Bookings</h2>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Package</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Participants</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.customerName}</TableCell>
                        <TableCell>{booking.packageTitle}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {booking.destination}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{new Date(booking.startDate).toLocaleDateString()}</div>
                            <div className="text-slate-500">to {new Date(booking.endDate).toLocaleDateString()}</div>
                          </div>
                        </TableCell>
                        <TableCell>{booking.participants}</TableCell>
                        <TableCell className="font-medium">
                          ${booking.totalAmount.toLocaleString()}
                        </TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Analytics Dashboard</h3>
              <p className="text-slate-600">Detailed analytics and reporting will be available in the full version</p>
              <Button className="mt-4">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Full Analytics
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
