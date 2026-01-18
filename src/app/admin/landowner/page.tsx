'use client'

import { useState, useEffect } from 'react'
import { FaEye, FaTrash, FaCheck, FaTimes } from 'react-icons/fa'

interface LandownerSubmission {
  id: string
  name: string
  email: string
  phone: string
  landLocation: string
  landSize: string
  landType: string
  message: string
  status: 'pending' | 'reviewed' | 'contacted' | 'rejected'
  createdAt: string
}

export default function AdminLandownerPage() {
  const [submissions, setSubmissions] = useState<LandownerSubmission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/landowner')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setSubmissions(data.data)
        } else {
          setSubmissions([])
        }
      })
      .catch(() => {
        setSubmissions([])
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Landowner Submissions</h2>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Contact</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Land Location</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Land Size</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {submissions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  No landowner submissions yet.
                </td>
              </tr>
            ) : (
              submissions.map((submission) => (
                <tr key={submission.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{submission.name}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="text-gray-900">{submission.email}</p>
                      <p className="text-gray-500">{submission.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{submission.landLocation}</td>
                  <td className="px-6 py-4 text-gray-600">{submission.landSize}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      submission.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      submission.status === 'reviewed' ? 'bg-blue-100 text-blue-700' :
                      submission.status === 'contacted' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {submission.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(submission.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="View Details">
                        <FaEye />
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded" title="Mark Contacted">
                        <FaCheck />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded" title="Reject">
                        <FaTimes />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
