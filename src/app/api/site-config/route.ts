import { NextRequest, NextResponse } from 'next/server'
import { getSiteConfig, updateSiteConfig } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { siteConfigSchema, validateData } from '@/lib/validators'

// GET /api/site-config - Public
export async function GET() {
  try {
    const config = await getSiteConfig()

    if (!config) {
      return NextResponse.json(
        { success: false, error: 'Site config not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: config,
    })
  } catch (error) {
    console.error('Get site config error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch site config' },
      { status: 500 }
    )
  }
}

// PUT /api/site-config - Admin only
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
    const validation = validateData(siteConfigSchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const success = await updateSiteConfig(validation.data)

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update site config' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Site config updated successfully',
    })
  } catch (error) {
    console.error('Update site config error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update site config' },
      { status: 500 }
    )
  }
}
