import { NextRequest, NextResponse } from 'next/server'
import { getMediaItemById, updateMediaItem, deleteMediaItem } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/media/[id] - Get single media item
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const item = await getMediaItemById(id)

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'Media item not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error('Get media item error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch media item' },
      { status: 500 }
    )
  }
}

// PUT /api/media/[id] - Update media item (Admin only)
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
    if (body.type && !['news', 'blog', 'event'].includes(body.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid type. Must be: news, blog, or event' },
        { status: 400 }
      )
    }

    const item = await updateMediaItem(id, body)

    if (!item) {
      return NextResponse.json(
        { success: false, error: 'Media item not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error('Update media item error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update media item' },
      { status: 500 }
    )
  }
}

// DELETE /api/media/[id] - Delete media item (Admin only)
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
    const success = await deleteMediaItem(id)

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Media item not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Media item deleted successfully',
    })
  } catch (error) {
    console.error('Delete media item error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete media item' },
      { status: 500 }
    )
  }
}
