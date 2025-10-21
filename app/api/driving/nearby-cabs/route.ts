import { NextRequest, NextResponse } from 'next/server'
import { drivingAPI } from '@/lib/maps'

export async function POST(request: NextRequest) {
  try {
    const { location, radius = 5 } = await request.json()

    if (!location) {
      return NextResponse.json(
        { error: 'Location is required' },
        { status: 400 }
      )
    }

    const cabs = await drivingAPI.findNearbyCabs(location, radius)

    return NextResponse.json({ cabs })
  } catch (error) {
    console.error('Nearby cabs error:', error)
    return NextResponse.json(
      { error: 'Failed to find nearby cabs' },
      { status: 500 }
    )
  }
}
