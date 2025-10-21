import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/database'
import Cab from '@/models/Cab'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const latitude = searchParams.get('latitude')
    const longitude = searchParams.get('longitude')
    const vehicleType = searchParams.get('type')
    const maxDistance = searchParams.get('maxDistance') || '10' // km
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Build query
    const query: any = {
      isActive: true,
      'availability.isAvailable': true
    }

    if (vehicleType) {
      query['vehicle.type'] = vehicleType
    }

    let cabs = await Cab.find(query)
      .populate('createdBy', 'firstName lastName')
      .sort({ averageRating: -1, createdAt: -1 })

    // Filter by distance if coordinates provided
    if (latitude && longitude) {
      const userLat = parseFloat(latitude)
      const userLng = parseFloat(longitude)
      const maxDist = parseFloat(maxDistance)

      cabs = cabs.filter(cab => {
        const distance = calculateDistance(
          userLat,
          userLng,
          cab.location.latitude,
          cab.location.longitude
        )
        return distance <= maxDist
      })
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const paginatedCabs = cabs.slice(skip, skip + limit)

    return NextResponse.json({
      cabs: paginatedCabs,
      pagination: {
        page,
        limit,
        total: cabs.length,
        pages: Math.ceil(cabs.length / limit)
      }
    })
  } catch (error) {
    console.error('Cabs fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const cabData = await request.json()

    // Validate required fields
    const requiredFields = ['driver', 'vehicle', 'location', 'pricing', 'createdBy']
    for (const field of requiredFields) {
      if (!cabData[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    const cab = await Cab.create(cabData)

    return NextResponse.json(
      {
        message: 'Cab created successfully',
        cab
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Cab creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}
