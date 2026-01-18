import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-secret-change-in-production'
)

// Routes that require admin role
const adminRoutes = ['/admin']

// Routes that require customer role
const portalRoutes = ['/portal']

// Routes that require authentication (any role)
const protectedRoutes = [...adminRoutes, ...portalRoutes]

// Public routes that should redirect if already authenticated
const authRoutes = ['/login']

async function verifyAuth(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as { userId: string; email: string; role: 'admin' | 'customer'; customerCode?: string }
  } catch {
    return null
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Get access token from cookies
  const accessToken = request.cookies.get('access_token')?.value
  const refreshToken = request.cookies.get('refresh_token')?.value

  // Verify the token
  let user = accessToken ? await verifyAuth(accessToken) : null

  // If access token is invalid but refresh token exists, try to use refresh token
  if (!user && refreshToken) {
    user = await verifyAuth(refreshToken)
  }

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route))
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route))
  const isPortalRoute = portalRoutes.some((route) => pathname.startsWith(route))
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route))

  // If user is authenticated and trying to access auth routes, redirect appropriately
  if (user && isAuthRoute) {
    if (user.role === 'admin') {
      return NextResponse.redirect(new URL('/admin', request.url))
    } else {
      return NextResponse.redirect(new URL('/portal', request.url))
    }
  }

  // If route is protected and user is not authenticated, redirect to login
  if (isProtectedRoute && !user) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Check role-based access
  if (user) {
    // Admin trying to access portal
    if (isPortalRoute && user.role === 'admin') {
      return NextResponse.redirect(new URL('/admin', request.url))
    }

    // Customer trying to access admin
    if (isAdminRoute && user.role !== 'admin') {
      return NextResponse.redirect(new URL('/portal', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images|.*\\..*|_next).*)',
  ],
}
