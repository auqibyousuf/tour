import { NextRequest, NextResponse } from 'next/server'
import { mapsAPI } from '@/lib/maps'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const routeId = searchParams.get('routeId')

    if (!routeId) {
      return NextResponse.json(
        { error: 'Route ID is required' },
        { status: 400 }
      )
    }

    const trafficInfo = await mapsAPI.getTrafficInfo(routeId)

    return NextResponse.json({ trafficInfo })
  } catch (error) {
    console.error('Traffic info error:', error)
    return NextResponse.json(
      { error: 'Failed to get traffic information' },
      { status: 500 }
    )
  }
}
