import { NextRequest, NextResponse } from 'next/server'
import { getEnquiries, createEnquiry, updateEnquiry } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { enquirySchema, validateData } from '@/lib/validators'

// GET /api/enquiries - Admin only
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const enquiries = await getEnquiries()

    return NextResponse.json({
      success: true,
      data: enquiries,
    })
  } catch (error) {
    console.error('Get enquiries error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch enquiries' },
      { status: 500 }
    )
  }
}

// POST /api/enquiries - Public
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = validateData(enquirySchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const enquiry = await createEnquiry({
      ...validation.data,
      status: 'new',
    })

    return NextResponse.json({
      success: true,
      data: enquiry,
      message: 'Enquiry submitted successfully',
    })
  } catch (error) {
    console.error('Create enquiry error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create enquiry' },
      { status: 500 }
    )
  }
}

// PUT /api/enquiries - Admin only (for updating status)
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
    const { id, ...updates } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Enquiry ID is required' },
        { status: 400 }
      )
    }

    const enquiry = await updateEnquiry(id, updates)

    if (!enquiry) {
      return NextResponse.json(
        { success: false, error: 'Enquiry not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: enquiry,
    })
  } catch (error) {
    console.error('Update enquiry error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update enquiry' },
      { status: 500 }
    )
  }
}
