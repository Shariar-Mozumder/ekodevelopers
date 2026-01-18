import { NextRequest, NextResponse } from 'next/server'
import { getAbout, updateAbout } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/about - Public
export async function GET() {
  try {
    const about = await getAbout()

    if (!about) {
      return NextResponse.json(
        { success: false, error: 'About data not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: about,
    })
  } catch (error) {
    console.error('Get about error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch about data' },
      { status: 500 }
    )
  }
}

// PUT /api/about - Admin only
export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()

    const success = await updateAbout(body)

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update about data' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'About data updated successfully',
    })
  } catch (error) {
    console.error('Update about error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update about data' },
      { status: 500 }
    )
  }
}
