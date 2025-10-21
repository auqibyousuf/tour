import { NextRequest, NextResponse } from 'next/server'
import { drivingAPI } from '@/lib/maps'

export async function POST(request: NextRequest) {
  try {
    const { origin, destination, cabType = 'sedan' } = await request.json()

    if (!origin || !destination) {
      return NextResponse.json(
        { error: 'Origin and destination are required' },
        { status: 400 }
      )
    }

    const fare = await drivingAPI.calculateFare(origin, destination, cabType)

    return NextResponse.json({ fare })
  } catch (error) {
    console.error('Fare calculation error:', error)
    return NextResponse.json(
      { error: 'Failed to calculate fare' },
      { status: 500 }
    )
  }
}
