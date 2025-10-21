// Custom Maps and Driving API utilities

export interface Location {
  latitude: number
  longitude: number
  address?: string
  city?: string
  country?: string
}

export interface Route {
  distance: number // in kilometers
  duration: number // in minutes
  polyline: string
  steps: RouteStep[]
}

export interface RouteStep {
  instruction: string
  distance: number
  duration: number
  startLocation: Location
  endLocation: Location
}

export interface TrafficInfo {
  routeId: string
  currentDelay: number // in minutes
  status: 'clear' | 'moderate' | 'heavy' | 'severe'
  incidents: TrafficIncident[]
}

export interface TrafficIncident {
  id: string
  type: 'accident' | 'construction' | 'road_closed' | 'other'
  description: string
  location: Location
  severity: 'low' | 'medium' | 'high'
  startTime: Date
  endTime?: Date
}

// Mock data for development
export const mockTrafficData: TrafficInfo[] = [
  {
    routeId: 'route-1',
    currentDelay: 5,
    status: 'moderate',
    incidents: [
      {
        id: 'incident-1',
        type: 'construction',
        description: 'Road construction on Main Street',
        location: { latitude: 40.7128, longitude: -74.0060, address: 'Main Street, NYC' },
        severity: 'medium',
        startTime: new Date(),
      }
    ]
  }
]

// Custom Maps API
export class MapsAPI {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  // Geocoding - Convert address to coordinates
  async geocodeAddress(address: string): Promise<Location> {
    // In production, use Google Maps Geocoding API or similar
    // For now, return mock data
    return {
      latitude: 40.7128 + (Math.random() - 0.5) * 0.1,
      longitude: -74.0060 + (Math.random() - 0.5) * 0.1,
      address,
      city: 'New York',
      country: 'USA'
    }
  }

  // Reverse Geocoding - Convert coordinates to address
  async reverseGeocode(lat: number, lng: number): Promise<Location> {
    // In production, use Google Maps Reverse Geocoding API
    return {
      latitude: lat,
      longitude: lng,
      address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      city: 'New York',
      country: 'USA'
    }
  }

  // Get route between two points
  async getRoute(origin: Location, destination: Location): Promise<Route> {
    // In production, use Google Maps Directions API
    const distance = this.calculateDistance(origin, destination)
    const duration = Math.round(distance * 2) // Assume 30 km/h average speed

    return {
      distance,
      duration,
      polyline: 'mock-polyline-string',
      steps: [
        {
          instruction: 'Head north on Main Street',
          distance: distance / 2,
          duration: duration / 2,
          startLocation: origin,
          endLocation: destination
        }
      ]
    }
  }

  // Get traffic information for a route
  async getTrafficInfo(routeId: string): Promise<TrafficInfo> {
    // In production, use Google Maps Traffic API
    return mockTrafficData.find(route => route.routeId === routeId) || {
      routeId,
      currentDelay: 0,
      status: 'clear',
      incidents: []
    }
  }

  // Calculate distance between two points (Haversine formula)
  private calculateDistance(point1: Location, point2: Location): number {
    const R = 6371 // Earth's radius in kilometers
    const dLat = this.toRadians(point2.latitude - point1.latitude)
    const dLon = this.toRadians(point2.longitude - point1.longitude)
    const a =
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(this.toRadians(point1.latitude)) * Math.cos(this.toRadians(point2.latitude)) *
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI/180)
  }
}

// Driving API for cab services
export class DrivingAPI {
  private mapsAPI: MapsAPI

  constructor(apiKey: string) {
    this.mapsAPI = new MapsAPI(apiKey)
  }

  // Find nearby cabs
  async findNearbyCabs(userLocation: Location, radius: number = 5): Promise<any[]> {
    // In production, query your database for cabs within radius
    // For now, return mock data
    return [
      {
        id: 'cab-1',
        driver: { name: 'John Doe', rating: 4.8 },
        vehicle: { make: 'Toyota', model: 'Camry', year: 2022, type: 'sedan' },
        location: {
          latitude: userLocation.latitude + (Math.random() - 0.5) * 0.01,
          longitude: userLocation.longitude + (Math.random() - 0.5) * 0.01,
          address: 'Nearby location'
        },
        pricing: { baseFare: 2.50, perKmRate: 1.20, perMinuteRate: 0.30 },
        estimatedArrival: 5 // minutes
      }
    ]
  }

  // Calculate fare for a trip
  async calculateFare(origin: Location, destination: Location, cabType: string = 'sedan'): Promise<number> {
    const route = await this.mapsAPI.getRoute(origin, destination)
    const baseFare = 2.50
    const perKmRate = 1.20
    const perMinuteRate = 0.30

    return baseFare + (route.distance * perKmRate) + (route.duration * perMinuteRate)
  }

  // Get real-time traffic for a route
  async getRouteTraffic(origin: Location, destination: Location): Promise<TrafficInfo> {
    const route = await this.mapsAPI.getRoute(origin, destination)
    return this.mapsAPI.getTrafficInfo(`route-${Date.now()}`)
  }
}

// Export singleton instances
export const mapsAPI = new MapsAPI(process.env.GOOGLE_MAPS_API_KEY || 'mock-key')
export const drivingAPI = new DrivingAPI(process.env.GOOGLE_MAPS_API_KEY || 'mock-key')
