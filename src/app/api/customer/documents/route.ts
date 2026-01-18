import { NextResponse } from 'next/server'
import { getDocumentsByCustomerId } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/customer/documents - Customer only (own data)
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['customer'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const documents = await getDocumentsByCustomerId(user!.userId)

    return NextResponse.json({
      success: true,
      data: documents,
    })
  } catch (error) {
    console.error('Get customer documents error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch documents' },
      { status: 500 }
    )
  }
}
