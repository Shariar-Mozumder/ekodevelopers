import { NextResponse } from 'next/server'
import { getTransactionsByCustomerId } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/customer/transactions - Customer only (own data)
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['customer'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const transactions = await getTransactionsByCustomerId(user!.userId)

    return NextResponse.json({
      success: true,
      data: transactions,
    })
  } catch (error) {
    console.error('Get customer transactions error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}
