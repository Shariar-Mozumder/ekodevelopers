import { NextRequest, NextResponse } from 'next/server'
import { getBookings, createBooking, updateBooking } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { bookingSchema, validateData } from '@/lib/validators'

// GET /api/bookings - Admin only
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const bookings = await getBookings()

    return NextResponse.json({
      success: true,
      data: bookings,
    })
  } catch (error) {
    console.error('Get bookings error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}

// POST /api/bookings - Public
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = validateData(bookingSchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    // Check if user is logged in to associate booking
    const user = await getCurrentUser()

    const booking = await createBooking({
      ...validation.data,
      message: validation.data.message || '',
      userId: user?.userId,
      status: 'pending',
    })

    return NextResponse.json({
      success: true,
      data: booking,
      message: 'Booking submitted successfully',
    })
  } catch (error) {
    console.error('Create booking error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

// PUT /api/bookings - Admin only (for updating status)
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
        { success: false, error: 'Booking ID is required' },
        { status: 400 }
      )
    }

    const booking = await updateBooking(id, updates)

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: booking,
    })
  } catch (error) {
    console.error('Update booking error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    )
  }
}
