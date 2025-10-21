import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/database'
import Hotel from '@/models/Hotel'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const city = searchParams.get('city')
    const country = searchParams.get('country')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const starRating = searchParams.get('starRating')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Build query
    const query: any = { isActive: true }

    if (city) {
      query['address.city'] = new RegExp(city, 'i')
    }
    if (country) {
      query['address.country'] = new RegExp(country, 'i')
    }
    if (minPrice || maxPrice) {
      query.pricePerNight = {}
      if (minPrice) query.pricePerNight.$gte = parseInt(minPrice)
      if (maxPrice) query.pricePerNight.$lte = parseInt(maxPrice)
    }
    if (starRating) {
      query.starRating = parseInt(starRating)
    }

    // Calculate pagination
    const skip = (page - 1) * limit

    // Execute query
    const hotels = await Hotel.find(query)
      .populate('createdBy', 'firstName lastName')
      .sort({ averageRating: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const total = await Hotel.countDocuments(query)

    return NextResponse.json({
      hotels,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Hotels fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const hotelData = await request.json()

    // Validate required fields
    const requiredFields = ['name', 'description', 'address', 'pricePerNight', 'createdBy']
    for (const field of requiredFields) {
      if (!hotelData[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    const hotel = await Hotel.create(hotelData)

    return NextResponse.json(
      {
        message: 'Hotel created successfully',
        hotel
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Hotel creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
