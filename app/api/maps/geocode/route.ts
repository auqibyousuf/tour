import { NextRequest, NextResponse } from 'next/server'
import { mapsAPI } from '@/lib/maps'

export async function POST(request: NextRequest) {
  try {
    const { address } = await request.json()

    if (!address) {
      return NextResponse.json(
        { error: 'Address is required' },
        { status: 400 }
      )
    }

    const location = await mapsAPI.geocodeAddress(address)

    return NextResponse.json({ location })
  } catch (error) {
    console.error('Geocoding error:', error)
    return NextResponse.json(
      { error: 'Failed to geocode address' },
      { status: 500 }
    )
  }
}
