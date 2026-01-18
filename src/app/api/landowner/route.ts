import { NextRequest, NextResponse } from 'next/server'
import { getLandownerSubmissions, createLandownerSubmission } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'
import { landownerSubmissionSchema, validateData } from '@/lib/validators'

// GET /api/landowner - Admin only
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const submissions = await getLandownerSubmissions()

    return NextResponse.json({
      success: true,
      data: submissions,
    })
  } catch (error) {
    console.error('Get landowner submissions error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch submissions' },
      { status: 500 }
    )
  }
}

// POST /api/landowner - Public
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = validateData(landownerSubmissionSchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const submission = await createLandownerSubmission({
      ...validation.data,
      status: 'new',
    })

    return NextResponse.json({
      success: true,
      data: submission,
      message: 'Submission received successfully',
    })
  } catch (error) {
    console.error('Create landowner submission error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to submit' },
      { status: 500 }
    )
  }
}
