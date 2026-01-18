import { NextRequest, NextResponse } from 'next/server'
import { getProjectBySlug, getProjectById, updateProject, deleteProject } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { projectSchema, validateData } from '@/lib/validators'

// GET /api/projects/[slug] - Public (supports both slug and id lookup)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    // Try to find by ID first, then by slug
    let project = await getProjectById(slug)
    if (!project) {
      project = await getProjectBySlug(slug)
    }

    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: project,
    })
  } catch (error) {
    console.error('Get project error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch project' },
      { status: 500 }
    )
  }
}

// PUT /api/projects/[slug] - Admin only (supports both slug and id lookup)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { slug } = await params

    // Try to find by ID first, then by slug
    let existingProject = await getProjectById(slug)
    if (!existingProject) {
      existingProject = await getProjectBySlug(slug)
    }

    if (!existingProject) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      )
    }

    const body = await request.json()
    const validation = validateData(projectSchema.partial(), body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const updatedProject = await updateProject(existingProject.id, validation.data)

    return NextResponse.json({
      success: true,
      data: updatedProject,
    })
  } catch (error) {
    console.error('Update project error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update project' },
      { status: 500 }
    )
  }
}

// DELETE /api/projects/[slug] - Admin only (supports both slug and id lookup)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { slug } = await params

    // Try to find by ID first, then by slug
    let existingProject = await getProjectById(slug)
    if (!existingProject) {
      existingProject = await getProjectBySlug(slug)
    }

    if (!existingProject) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      )
    }

    const deleted = await deleteProject(existingProject.id)

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete project' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully',
    })
  } catch (error) {
    console.error('Delete project error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete project' },
      { status: 500 }
    )
  }
}
