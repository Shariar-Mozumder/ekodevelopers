'use client'

import { useState, useEffect } from 'react'
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa'

interface Campaign {
  id: string
  title: string
  subtitle: string
  type: 'slider' | 'video'
  priority: number
  active: boolean
  image: string | null
  video: {
    type: 'static' | 'youtube'
    url: string
    autoplay?: boolean
    loop?: boolean
    muted?: boolean
  } | null
  textOverlay: {
    title: string
    subtitle: string
    position: 'center' | 'left' | 'right'
  }
  link: string
}

const initialFormData = {
  title: '',
  subtitle: '',
  type: 'slider' as 'slider' | 'video',
  priority: 1,
  active: true,
  image: '',
  video: null as Campaign['video'],
  textOverlay: {
    title: '',
    subtitle: '',
    position: 'center' as 'center' | 'left' | 'right',
  },
  link: '',
}

export default function AdminCampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null)
  const [formData, setFormData] = useState(initialFormData)
  const [saving, setSaving] = useState(false)

  const loadCampaigns = () => {
    fetch('/api/campaigns')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setCampaigns(data.data)
        } else {
          setCampaigns([])
        }
      })
      .catch(() => {
        setCampaigns([])
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadCampaigns()
  }, [])

  const handleAdd = () => {
    setEditingCampaign(null)
    setFormData(initialFormData)
    setShowModal(true)
  }

  const handleEdit = (campaign: Campaign) => {
    setEditingCampaign(campaign)
    setFormData({
      title: campaign.title,
      subtitle: campaign.subtitle || '',
      type: campaign.type,
      priority: campaign.priority,
      active: campaign.active,
      image: campaign.image || '',
      video: campaign.video,
      textOverlay: campaign.textOverlay || { title: '', subtitle: '', position: 'center' },
      link: campaign.link || '',
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this campaign?')) return
    try {
      const res = await fetch(`/api/campaigns/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        loadCampaigns()
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const url = editingCampaign ? `/api/campaigns/${editingCampaign.id}` : '/api/campaigns'
      const method = editingCampaign ? 'PUT' : 'POST'

      const submitData = {
        ...formData,
        image: formData.image || null,
        video: formData.type === 'video' && formData.video ? formData.video : null,
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      })
      const data = await res.json()
      if (data.success) {
        setShowModal(false)
        loadCampaigns()
      } else {
        alert(data.error || 'Failed to save campaign')
      }
    } catch (error) {
      console.error(error)
      alert('Failed to save campaign')
    } finally {
      setSaving(false)
    }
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
        <h2 className="text-2xl font-bold">Campaigns Management</h2>
        <button onClick={handleAdd} className="btn btn-primary flex items-center gap-2">
          <FaPlus /> Add Campaign
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Subtitle</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Type</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Priority</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {campaigns.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No campaigns found. Add your first campaign to get started.
                </td>
              </tr>
            ) : (
              campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{campaign.title}</td>
                  <td className="px-6 py-4 text-gray-600">{campaign.subtitle}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      campaign.type === 'video' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {campaign.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{campaign.priority}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      campaign.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {campaign.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(campaign)} className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <FaEdit />
                      </button>
                      <button onClick={() => handleDelete(campaign.id)} className="p-2 text-red-600 hover:bg-red-50 rounded">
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

      {/* Add/Edit Campaign Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">
                {editingCampaign ? 'Edit Campaign' : 'Add New Campaign'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select
                    required
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'slider' | 'video' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="slider">Slider</option>
                    <option value="video">Video</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.active}
                      onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Active</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="/images/campaigns/banner.jpg"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
                <input
                  type="text"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  placeholder="/projects/project-slug"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Text Overlay Section */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Text Overlay</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Overlay Title</label>
                    <input
                      type="text"
                      value={formData.textOverlay.title}
                      onChange={(e) => setFormData({
                        ...formData,
                        textOverlay: { ...formData.textOverlay, title: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Overlay Subtitle</label>
                    <input
                      type="text"
                      value={formData.textOverlay.subtitle}
                      onChange={(e) => setFormData({
                        ...formData,
                        textOverlay: { ...formData.textOverlay, subtitle: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                    <select
                      value={formData.textOverlay.position}
                      onChange={(e) => setFormData({
                        ...formData,
                        textOverlay: { ...formData.textOverlay, position: e.target.value as 'center' | 'left' | 'right' }
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="center">Center</option>
                      <option value="left">Left</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Video Section (shown only for video type) */}
              {formData.type === 'video' && (
                <div className="border-t pt-4">
                  <h4 className="font-medium mb-3">Video Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Video Type</label>
                      <select
                        value={formData.video?.type || 'youtube'}
                        onChange={(e) => setFormData({
                          ...formData,
                          video: {
                            type: e.target.value as 'static' | 'youtube',
                            url: formData.video?.url || '',
                            autoplay: formData.video?.autoplay,
                            loop: formData.video?.loop,
                            muted: formData.video?.muted,
                          }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="youtube">YouTube</option>
                        <option value="static">Static Video</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Video URL</label>
                      <input
                        type="url"
                        value={formData.video?.url || ''}
                        onChange={(e) => setFormData({
                          ...formData,
                          video: {
                            type: formData.video?.type || 'youtube',
                            url: e.target.value,
                            autoplay: formData.video?.autoplay,
                            loop: formData.video?.loop,
                            muted: formData.video?.muted,
                          }
                        })}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                </div>
              )}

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
                  {saving ? 'Saving...' : (editingCampaign ? 'Update Campaign' : 'Create Campaign')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
