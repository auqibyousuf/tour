'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MapPin, Clock, Car, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

interface TrafficData {
  id: string
  route: string
  status: 'clear' | 'moderate' | 'heavy' | 'severe'
  duration: string
  delay: number
  lastUpdated: string
}

const mockTrafficData: TrafficData[] = [
  {
    id: '1',
    route: 'Downtown to Airport',
    status: 'moderate',
    duration: '25 min',
    delay: 5,
    lastUpdated: '2 min ago'
  },
  {
    id: '2',
    route: 'City Center to Beach',
    status: 'clear',
    duration: '15 min',
    delay: 0,
    lastUpdated: '1 min ago'
  },
  {
    id: '3',
    route: 'Airport to Hotel District',
    status: 'heavy',
    duration: '45 min',
    delay: 15,
    lastUpdated: '3 min ago'
  },
  {
    id: '4',
    route: 'Shopping Mall to Downtown',
    status: 'severe',
    duration: '60 min',
    delay: 25,
    lastUpdated: '1 min ago'
  }
]

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'clear':
      return {
        variant: 'default' as const,
        label: 'Clear',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        icon: CheckCircle
      }
    case 'moderate':
      return {
        variant: 'secondary' as const,
        label: 'Moderate',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-100',
        icon: Clock
      }
    case 'heavy':
      return {
        variant: 'outline' as const,
        label: 'Heavy',
        color: 'text-orange-600',
        bgColor: 'bg-orange-100',
        icon: AlertTriangle
      }
    case 'severe':
      return {
        variant: 'destructive' as const,
        label: 'Severe',
        color: 'text-red-600',
        bgColor: 'bg-red-100',
        icon: XCircle
      }
    default:
      return {
        variant: 'default' as const,
        label: 'Unknown',
        color: 'text-gray-600',
        bgColor: 'bg-gray-100',
        icon: Clock
      }
  }
}

export default function TrafficPage() {
  const [trafficData, setTrafficData] = useState<TrafficData[]>(mockTrafficData)
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        setTrafficData(prev => prev.map(item => ({
          ...item,
          lastUpdated: 'Just now'
        })))
      }, 30000) // Update every 30 seconds

      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const getDelayPercentage = (delay: number) => {
    return Math.min((delay / 30) * 100, 100) // Max 30 min delay = 100%
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-slate-900">Real-Time Traffic Status</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Stay informed about current traffic conditions and plan your routes accordingly
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Traffic Overview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Current Traffic Conditions</h2>
              <div className="flex items-center space-x-2">
                <Button
                  variant={autoRefresh ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setAutoRefresh(!autoRefresh)}
                >
                  {autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trafficData.map((route) => {
                const config = getStatusConfig(route.status)
                const Icon = config.icon

                return (
                  <Card
                    key={route.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedRoute === route.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedRoute(selectedRoute === route.id ? null : route.id)}
                  >
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{route.route}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <Icon className={`h-4 w-4 ${config.color}`} />
                              <Badge variant={config.variant} className={config.bgColor}>
                                {config.label}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">{route.duration}</p>
                            <p className="text-sm text-muted-foreground">
                              {route.delay > 0 ? `+${route.delay} min delay` : 'No delay'}
                            </p>
                          </div>
                        </div>

                        {route.delay > 0 && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Delay severity</span>
                              <span>{route.delay} min</span>
                            </div>
                            <Progress
                              value={getDelayPercentage(route.delay)}
                              className="h-2"
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Updated {route.lastUpdated}</span>
                          <MapPin className="h-4 w-4" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Traffic Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  <span>Traffic Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Major construction on Highway 101 causing 20-minute delays
                  </AlertDescription>
                </Alert>
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Accident on Main Street - expect heavy traffic
                  </AlertDescription>
                </Alert>
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    All clear on Airport Expressway
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Traffic Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-3 w-3 rounded-full bg-green-500"></div>
                      <span className="text-sm">Clear Routes</span>
                    </div>
                    <span className="font-semibold">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                      <span className="text-sm">Moderate Traffic</span>
                    </div>
                    <span className="font-semibold">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-3 w-3 rounded-full bg-orange-500"></div>
                      <span className="text-sm">Heavy Traffic</span>
                    </div>
                    <span className="font-semibold">1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-3 w-3 rounded-full bg-red-500"></div>
                      <span className="text-sm">Severe Delays</span>
                    </div>
                    <span className="font-semibold">1</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Route Planning */}
            <Card>
              <CardHeader>
                <CardTitle>Plan Your Route</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full">
                  <Car className="h-4 w-4 mr-2" />
                  Get Directions
                </Button>
                <Button variant="outline" className="w-full">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find Alternative Routes
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
