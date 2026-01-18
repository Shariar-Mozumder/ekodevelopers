import { NextResponse } from 'next/server'
import { getCustomerPropertiesByCustomerId } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/customer/properties - Customer only (own data)
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['customer'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const properties = await getCustomerPropertiesByCustomerId(user!.userId)

    return NextResponse.json({
      success: true,
      data: properties,
    })
  } catch (error) {
    console.error('Get customer properties error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch properties' },
      { status: 500 }
    )
  }
}
