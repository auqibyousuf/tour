import { NextRequest, NextResponse } from 'next/server'
import { mapsAPI } from '@/lib/maps'

export async function POST(request: NextRequest) {
  try {
    const { origin, destination } = await request.json()

    if (!origin || !destination) {
      return NextResponse.json(
        { error: 'Origin and destination are required' },
        { status: 400 }
      )
    }

    const route = await mapsAPI.getRoute(origin, destination)

    return NextResponse.json({ route })
  } catch (error) {
    console.error('Route calculation error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate route' },
      { status: 500 }
    )
  }
}
