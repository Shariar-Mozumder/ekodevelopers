import { NextRequest, NextResponse } from 'next/server'
import { getCustomerUpdateById, updateCustomerUpdate, deleteCustomerUpdate } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/updates/[id] - Get single update (Admin only)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { id } = await params
    const update = await getCustomerUpdateById(id)

    if (!update) {
      return NextResponse.json(
        { success: false, error: 'Update not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: update,
    })
  } catch (error) {
    console.error('Get update error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch update' },
      { status: 500 }
    )
  }
}

// PUT /api/updates/[id] - Update project update (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { id } = await params
    const body = await request.json()

    // Validate type if provided
    if (body.type && !['progress', 'announcement', 'milestone'].includes(body.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid type. Must be: progress, announcement, or milestone' },
        { status: 400 }
      )
    }

    const update = await updateCustomerUpdate(id, body)

    if (!update) {
      return NextResponse.json(
        { success: false, error: 'Update not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: update,
    })
  } catch (error) {
    console.error('Update project update error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update' },
      { status: 500 }
    )
  }
}

// DELETE /api/updates/[id] - Delete project update (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { id } = await params
    const success = await deleteCustomerUpdate(id)

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Update not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Update deleted successfully',
    })
  } catch (error) {
    console.error('Delete update error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete update' },
      { status: 500 }
    )
  }
}
