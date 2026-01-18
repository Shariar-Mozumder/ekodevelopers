'use client'

import { useState, useEffect } from 'react'
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa'
import { Project } from '@/types'

interface ProjectUpdate {
  id: string
  projectId: string
  projectName: string
  title: string
  content: string
  type: 'progress' | 'announcement' | 'milestone'
  photos: string[]
  createdAt: string
}

const initialFormData = {
  projectId: '',
  title: '',
  content: '',
  type: 'progress' as 'progress' | 'announcement' | 'milestone',
  photos: [] as string[],
}

export default function AdminUpdatesPage() {
  const [updates, setUpdates] = useState<ProjectUpdate[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingUpdate, setEditingUpdate] = useState<ProjectUpdate | null>(null)
  const [formData, setFormData] = useState(initialFormData)
  const [saving, setSaving] = useState(false)

  const loadUpdates = () => {
    fetch('/api/updates')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setUpdates(data.data)
        } else {
          setUpdates([])
        }
      })
      .catch(() => {
        setUpdates([])
      })
      .finally(() => setLoading(false))
  }

  const loadProjects = () => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setProjects(data.data)
        }
      })
      .catch(() => {
        setProjects([])
      })
  }

  useEffect(() => {
    loadUpdates()
    loadProjects()
  }, [])

  const handleAdd = () => {
    setEditingUpdate(null)
    setFormData(initialFormData)
    setShowModal(true)
  }

  const handleEdit = (update: ProjectUpdate) => {
    setEditingUpdate(update)
    setFormData({
      projectId: update.projectId,
      title: update.title,
      content: update.content,
      type: update.type,
      photos: update.photos || [],
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this update?')) return
    try {
      const res = await fetch(`/api/updates/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        loadUpdates()
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editingUpdate ? `/api/updates/${editingUpdate.id}` : '/api/updates'
      const method = editingUpdate ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setShowModal(false)
        loadUpdates()
      } else {
        alert(data.error || 'Failed to save update')
      }
    } catch (error) {
      console.error(error)
      alert('Failed to save update')
    } finally {
      setSaving(false)
    }
  }

  const getProjectName = (projectId: string) => {
    const project = projects.find(p => p.id === projectId)
    return project?.name || projectId
  }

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
        <h2 className="text-2xl font-bold">Project Updates</h2>
        <button onClick={handleAdd} className="btn btn-primary flex items-center gap-2">
          <FaPlus /> Add Update
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Project</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Type</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Content</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Photos</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {updates.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  No project updates yet. Add updates to keep stakeholders informed.
                </td>
              </tr>
            ) : (
              updates.map((update) => (
                <tr key={update.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{update.projectName || getProjectName(update.projectId)}</td>
                  <td className="px-6 py-4 text-gray-900">{update.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      update.type === 'progress' ? 'bg-blue-100 text-blue-700' :
                      update.type === 'milestone' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {update.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{update.content}</td>
                  <td className="px-6 py-4 text-gray-600">{update.photos?.length || 0} photos</td>
                  <td className="px-6 py-4 text-gray-600">
                    {update.createdAt ? new Date(update.createdAt).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(update)} className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(update.id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Update Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">
                {editingUpdate ? 'Edit Update' : 'Add New Update'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project *</label>
                <select
                  required
                  value={formData.projectId}
                  onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select a project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>{project.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'progress' | 'announcement' | 'milestone' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="progress">Progress Update</option>
                    <option value="announcement">Announcement</option>
                    <option value="milestone">Milestone</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
                <textarea
                  rows={6}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Describe the update..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Photo URLs (comma-separated)</label>
                <textarea
                  rows={2}
                  value={formData.photos.join(', ')}
                  onChange={(e) => setFormData({
                    ...formData,
                    photos: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  })}
                  placeholder="/images/updates/photo1.jpg, /images/updates/photo2.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
                <p className="text-xs text-gray-500 mt-1">Enter multiple photo URLs separated by commas</p>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-primary px-6"
                >
                  {saving ? 'Saving...' : (editingUpdate ? 'Update' : 'Create Update')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
