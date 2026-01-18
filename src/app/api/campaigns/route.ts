import { NextRequest, NextResponse } from 'next/server'
import { getCampaigns, getAllCampaigns, createCampaign } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { campaignSchema, validateData } from '@/lib/validators'

// GET /api/campaigns - Public (active only) or Admin (all)
export async function GET() {
  try {
    const user = await getCurrentUser()

    // Admin gets all campaigns, public gets only active
    const campaigns = hasRole(user, ['admin'])
      ? await getAllCampaigns()
      : await getCampaigns()

    return NextResponse.json({
      success: true,
      data: campaigns,
    })
  } catch (error) {
    console.error('Get campaigns error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch campaigns' },
      { status: 500 }
    )
  }
}

// POST /api/campaigns - Admin only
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
    const validation = validateData(campaignSchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const campaign = await createCampaign({
      ...validation.data,
      subtitle: validation.data.subtitle || '',
    })

    return NextResponse.json({
      success: true,
      data: campaign,
    })
  } catch (error) {
    console.error('Create campaign error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create campaign' },
      { status: 500 }
    )
  }
}
