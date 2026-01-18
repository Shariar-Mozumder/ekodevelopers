import { NextResponse } from 'next/server'
import { getCustomerUpdatesByCustomerId, getCustomerPropertiesByCustomerId, getCustomerUpdatesByProjectId } from '@/lib/db'
import { getCurrentUser, hasRole } from '@/lib/auth'

// GET /api/customer/updates - Customer only (own data + project updates)
export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!hasRole(user, ['customer'])) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      )
    }

    // Get updates specifically for this customer
    const personalUpdates = await getCustomerUpdatesByCustomerId(user!.userId)

    // Get customer's properties to find their projects
    const properties = await getCustomerPropertiesByCustomerId(user!.userId)
    const projectIds = [...new Set(properties.map((p) => p.projectId))]

    // Get project updates for their projects
    const projectUpdatesPromises = projectIds.map((pid) => getCustomerUpdatesByProjectId(pid))
    const projectUpdatesArrays = await Promise.all(projectUpdatesPromises)
    const projectUpdates = projectUpdatesArrays.flat()

    // Combine and deduplicate updates
    const allUpdates = [...personalUpdates, ...projectUpdates]
    const uniqueUpdates = allUpdates.filter(
      (update, index, self) => index === self.findIndex((u) => u.id === update.id)
    )

    // Sort by date (newest first)
    uniqueUpdates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return NextResponse.json({
      success: true,
      data: uniqueUpdates,
    })
  } catch (error) {
    console.error('Get customer updates error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch updates' },
      { status: 500 }
    )
  }
}
