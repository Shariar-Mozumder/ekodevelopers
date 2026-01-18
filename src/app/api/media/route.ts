import { NextRequest, NextResponse } from 'next/server'
import { getMedia, updateMedia, getAllMediaItems, createMediaItem } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/media - Public (returns MediaData) or Admin (returns flat array with ?format=list)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const format = searchParams.get('format')
    const user = await getCurrentUser()

    // If admin requests flat list format
    if (format === 'list' && hasRole(user, ['admin'])) {
      const items = await getAllMediaItems()
      return NextResponse.json({
        success: true,
        data: items,
      })
    }

    // Default: return grouped MediaData
    const media = await getMedia()

    if (!media) {
      return NextResponse.json(
        { success: false, error: 'Media data not found' },
        { status: 404 }
      )
    }

    // For admin without format param, return flat list
    if (hasRole(user, ['admin'])) {
      const items = await getAllMediaItems()
      return NextResponse.json({
        success: true,
        data: items,
      })
    }

    return NextResponse.json({
      success: true,
      data: media,
    })
  } catch (error) {
    console.error('Get media error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch media' },
      { status: 500 }
    )
  }
}

// POST /api/media - Admin only (create new media item)
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()

    // Validate required fields
    if (!body.title || !body.type || !body.date) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: title, type, date' },
        { status: 400 }
      )
    }

    // Validate type
    if (!['news', 'blog', 'event'].includes(body.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid type. Must be: news, blog, or event' },
        { status: 400 }
      )
    }

    const item = await createMediaItem({
      title: body.title,
      type: body.type,
      slug: body.slug || '',
      date: body.date,
      image: body.image || '',
      excerpt: body.excerpt || '',
      content: body.content || '',
      published: body.published !== false,
    })

    return NextResponse.json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error('Create media item error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create media item' },
      { status: 500 }
    )
  }
}

// PUT /api/media - Admin only (update entire media data)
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

    const success = await updateMedia(body)

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update media' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Media updated successfully',
    })
  } catch (error) {
    console.error('Update media error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update media' },
      { status: 500 }
    )
  }
}
