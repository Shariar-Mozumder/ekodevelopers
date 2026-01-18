import { NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/auth'
import { getUserById } from '@/lib/db'

export async function GET() {
  try {
    const authUser = await getCurrentUser()

    if (!authUser) {
      return NextResponse.json(
        { success: false, error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Get full user data from database
    const user = await getUserById(authUser.userId)

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      )
    }

    // Return user info (without password)
    const { passwordHash, ...publicUser } = user

    return NextResponse.json({
      success: true,
      data: publicUser,
    })
  } catch (error) {
    console.error('Get current user error:', error)
    return NextResponse.json(
      { success: false, error: 'An error occurred' },
      { status: 500 }
    )
  }
}
