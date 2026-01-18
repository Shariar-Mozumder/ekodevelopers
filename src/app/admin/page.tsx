'use client'

import { useState, useEffect } from 'react'
import { FaBuilding, FaUsers, FaCalendarAlt, FaEnvelope } from 'react-icons/fa'

interface Stats {
  projects: number
  users: number
  bookings: number
  enquiries: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ projects: 0, users: 0, bookings: 0, enquiries: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projectsRes, usersRes, bookingsRes, enquiriesRes] = await Promise.all([
          fetch('/api/projects'),
          fetch('/api/users'),
          fetch('/api/bookings'),
          fetch('/api/enquiries'),
        ])

        const [projects, users, bookings, enquiries] = await Promise.all([
          projectsRes.json(),
          usersRes.json(),
          bookingsRes.json(),
          enquiriesRes.json(),
        ])

        setStats({
          projects: projects.data?.length || 0,
          users: users.data?.length || 0,
          bookings: bookings.data?.length || 0,
          enquiries: enquiries.data?.length || 0,
        })
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    )
  }

  const statCards = [
    { label: 'Total Projects', value: stats.projects, icon: FaBuilding, color: 'bg-blue-500' },
    { label: 'Total Users', value: stats.users, icon: FaUsers, color: 'bg-green-500' },
    { label: 'Bookings', value: stats.bookings, icon: FaCalendarAlt, color: 'bg-yellow-500' },
    { label: 'Enquiries', value: stats.enquiries, icon: FaEnvelope, color: 'bg-purple-500' },
  ]

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-full text-white`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/admin/projects"
              className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-4 rounded-lg text-center transition-colors"
            >
              <FaBuilding className="mx-auto mb-2" size={24} />
              <span className="text-sm font-medium">Manage Projects</span>
            </a>
            <a
              href="/admin/users"
              className="bg-green-50 hover:bg-green-100 text-green-700 p-4 rounded-lg text-center transition-colors"
            >
              <FaUsers className="mx-auto mb-2" size={24} />
              <span className="text-sm font-medium">Manage Users</span>
            </a>
            <a
              href="/admin/bookings"
              className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 p-4 rounded-lg text-center transition-colors"
            >
              <FaCalendarAlt className="mx-auto mb-2" size={24} />
              <span className="text-sm font-medium">View Bookings</span>
            </a>
            <a
              href="/admin/enquiries"
              className="bg-purple-50 hover:bg-purple-100 text-purple-700 p-4 rounded-lg text-center transition-colors"
            >
              <FaEnvelope className="mx-auto mb-2" size={24} />
              <span className="text-sm font-medium">View Enquiries</span>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">System Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">API Status</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Database</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Last Updated</span>
              <span className="text-gray-500 text-sm">
                {new Date().toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
