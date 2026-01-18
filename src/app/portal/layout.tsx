'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  FaHome,
  FaBuilding,
  FaMoneyBillWave,
  FaFileAlt,
  FaBell,
  FaEnvelope,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from 'react-icons/fa'

const menuItems = [
  { label: 'Dashboard', path: '/portal', icon: FaHome },
  { label: 'My Properties', path: '/portal/properties', icon: FaBuilding },
  { label: 'Transactions', path: '/portal/transactions', icon: FaMoneyBillWave },
  { label: 'Documents', path: '/portal/documents', icon: FaFileAlt },
  { label: 'Updates', path: '/portal/updates', icon: FaBell },
  { label: 'Messages', path: '/portal/messages', icon: FaEnvelope },
  { label: 'Profile', path: '/portal/profile', icon: FaUser },
]

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string; customerCode?: string } | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUser(data.data)
        } else {
          router.push('/login')
        }
      })
      .catch(() => router.push('/login'))
  }, [router])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
    router.refresh()
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-primary-800 text-white transition-all z-50 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-4 border-b border-primary-700 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Customer Portal</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-primary-700 rounded"
          >
            {sidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {sidebarOpen && (
          <div className="p-4 border-b border-primary-700">
            <p className="text-sm text-primary-200">Welcome,</p>
            <p className="font-semibold">{user.name}</p>
            {user.customerCode && (
              <p className="text-xs text-primary-300 mt-1">{user.customerCode}</p>
            )}
          </div>
        )}

        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-600 text-white'
                        : 'text-primary-200 hover:bg-primary-700 hover:text-white'
                    }`}
                  >
                    <Icon className="text-lg" />
                    {sidebarOpen && <span>{item.label}</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-primary-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-primary-200 hover:text-white w-full rounded-lg hover:bg-primary-700 transition-colors"
          >
            <FaSignOutAlt className="text-lg" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            {menuItems.find((item) => item.path === pathname)?.label || 'Customer Portal'}
          </h2>
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            Visit Website
          </Link>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
