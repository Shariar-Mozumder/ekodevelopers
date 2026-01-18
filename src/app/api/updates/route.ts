import { NextRequest, NextResponse } from 'next/server'
import { getCustomerUpdates, createCustomerUpdate, getProjects } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/updates - Admin only (get all project updates)
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const updates = await getCustomerUpdates()
    const projects = await getProjects()

    // Add project name to each update
    const updatesWithProjectNames = updates.map((update) => {
      const project = projects.find((p) => p.id === update.projectId)
      return {
        ...update,
        projectName: project?.name || 'Unknown Project',
      }
    })

    // Sort by createdAt descending (newest first)
    updatesWithProjectNames.sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    return NextResponse.json({
      success: true,
      data: updatesWithProjectNames,
    })
  } catch (error) {
    console.error('Get updates error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch updates' },
      { status: 500 }
    )
  }
}

// POST /api/updates - Admin only (create new project update)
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
    if (!body.projectId || !body.title || !body.content || !body.type) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: projectId, title, content, type' },
        { status: 400 }
      )
    }

    // Validate type
    if (!['progress', 'announcement', 'milestone'].includes(body.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid type. Must be: progress, announcement, or milestone' },
        { status: 400 }
      )
    }

    const update = await createCustomerUpdate({
      projectId: body.projectId,
      customerId: body.customerId || undefined,
      title: body.title,
      content: body.content,
      type: body.type,
      photos: body.photos || [],
    })

    return NextResponse.json({
      success: true,
      data: update,
    })
  } catch (error) {
    console.error('Create update error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create update' },
      { status: 500 }
    )
  }
}
