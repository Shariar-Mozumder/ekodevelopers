import { NextRequest, NextResponse } from 'next/server'
import { getMessagesByCustomerId, markMessageAsRead } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/customer/messages - Customer only (own data)
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['customer'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const messages = await getMessagesByCustomerId(user!.userId)

    // Sort by date (newest first)
    messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return NextResponse.json({
      success: true,
      data: messages,
    })
  } catch (error) {
    console.error('Get customer messages error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch messages' },
      { status: 500 }
    )
  }
}

// PUT /api/customer/messages - Mark message as read
export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['customer'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { id } = body

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Message ID is required' },
        { status: 400 }
      )
    }

    // Verify the message belongs to this customer
    const messages = await getMessagesByCustomerId(user!.userId)
    const message = messages.find((m) => m.id === id)

    if (!message) {
      return NextResponse.json(
        { success: false, error: 'Message not found' },
        { status: 404 }
      )
    }

    const updatedMessage = await markMessageAsRead(id)

    return NextResponse.json({
      success: true,
      data: updatedMessage,
    })
  } catch (error) {
    console.error('Update message error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update message' },
      { status: 500 }
    )
  }
}
