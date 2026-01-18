import { NextRequest, NextResponse } from 'next/server'
import { getUsers, createUser, getUserByEmail } from '@/lib/db'
import { getCurrentUser, hasRole, hashPassword, generateCustomerCode } from '@/lib/auth'
import { createUserSchema, validateData } from '@/lib/validators'

// GET /api/users - Admin only
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const users = await getUsers()

    // Remove password hashes from response
    const publicUsers = users.map(({ passwordHash, ...u }) => u)

    return NextResponse.json({
      success: true,
      data: publicUsers,
    })
  } catch (error) {
    console.error('Get users error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

// POST /api/users - Admin only
export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!hasRole(currentUser, ['admin'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const validation = validateData(createUserSchema, body)

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      )
    }

    const { email, password, name, phone, role, assignedProjects } = validation.data

    // Check if email already exists
    const existingUser = await getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Email already in use' },
        { status: 400 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Generate customer code for customers
    const customerCode = role === 'customer' ? generateCustomerCode() : undefined

    const newUser = await createUser({
      email,
      passwordHash,
      name,
      phone,
      role,
      customerCode,
      assignedProjects: assignedProjects || [],
      status: 'active',
    })

    // Remove password hash from response
    const { passwordHash: _, ...publicUser } = newUser

    return NextResponse.json({
      success: true,
      data: publicUser,
    })
  } catch (error) {
    console.error('Create user error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
