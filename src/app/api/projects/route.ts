import { NextRequest, NextResponse } from 'next/server'
import { getProjects, createProject, getFeaturedProjects } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { projectSchema, validateData } from '@/lib/validators'

// GET /api/projects - Public
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const featured = searchParams.get('featured')
    const type = searchParams.get('type')
    const status = searchParams.get('status')
    const location = searchParams.get('location')
    const category = searchParams.get('category')

    let projects = featured === 'true'
      ? await getFeaturedProjects()
      : await getProjects()

    // Apply filters
    if (type) {
      projects = projects.filter((p) => p.type === type)
    }
    if (status) {
      projects = projects.filter((p) => p.status === status)
    }
    if (location) {
      projects = projects.filter((p) => p.location === location)
    }
    if (category) {
      projects = projects.filter((p) => p.category === category)
    }

    return NextResponse.json({
      success: true,
      data: projects,
    })
  } catch (error) {
    console.error('Get projects error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Admin only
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
    const validation = validateData(projectSchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const project = await createProject({
      ...validation.data,
      category: validation.data.category || '',
    })

    return NextResponse.json({
      success: true,
      data: project,
    })
  } catch (error) {
    console.error('Create project error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    )
  }
}
