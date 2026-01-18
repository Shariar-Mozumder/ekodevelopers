'use client'

import { useState, useEffect } from 'react'
import { FaSave } from 'react-icons/fa'

interface SiteConfig {
  site: {
    name: string
    tagline: string
    logo: string
    favicon: string
  }
  contact: {
    phone: string
    email: string
    address: string
    hotline: string
    whatsapp: string
  }
  socialMedia: {
    facebook: string
    twitter: string
    instagram: string
    linkedin: string
    youtube: string
  }
}

export default function AdminSiteConfigPage() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetch('/api/site-config')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setConfig(data.data)
        } else {
          // Set default config if API fails
          setConfig({
            site: { name: '', tagline: '', logo: '', favicon: '' },
            contact: { phone: '', email: '', address: '', hotline: '', whatsapp: '' },
            socialMedia: { facebook: '', twitter: '', instagram: '', linkedin: '', youtube: '' }
          })
        }
      })
      .catch(() => {
        setConfig({
          site: { name: '', tagline: '', logo: '', favicon: '' },
          contact: { phone: '', email: '', address: '', hotline: '', whatsapp: '' },
          socialMedia: { facebook: '', twitter: '', instagram: '', linkedin: '', youtube: '' }
        })
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/site-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      })
      const data = await res.json()
      if (data.success) {
        alert('Site configuration saved successfully!')
      }
    } catch (error) {
      console.error(error)
      alert('Failed to save configuration')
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

  if (!config) {
    return <div className="text-center py-8">Failed to load configuration</div>
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Site Configuration</h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn btn-primary flex items-center gap-2"
        >
          <FaSave /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Site Info */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Site Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
              <input
                type="text"
                value={config.site.name}
                onChange={(e) => setConfig({
                  ...config,
                  site: { ...config.site, name: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <input
                type="text"
                value={config.site.tagline}
                onChange={(e) => setConfig({
                  ...config,
                  site: { ...config.site, tagline: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input
                type="text"
                value={config.contact.phone}
                onChange={(e) => setConfig({
                  ...config,
                  contact: { ...config.contact, phone: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={config.contact.email}
                onChange={(e) => setConfig({
                  ...config,
                  contact: { ...config.contact, email: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Hotline</label>
              <input
                type="text"
                value={config.contact.hotline}
                onChange={(e) => setConfig({
                  ...config,
                  contact: { ...config.contact, hotline: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
              <input
                type="text"
                value={config.contact.whatsapp}
                onChange={(e) => setConfig({
                  ...config,
                  contact: { ...config.contact, whatsapp: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea
                value={config.contact.address}
                onChange={(e) => setConfig({
                  ...config,
                  contact: { ...config.contact, address: e.target.value }
                })}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Social Media Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
              <input
                type="url"
                value={config.socialMedia.facebook}
                onChange={(e) => setConfig({
                  ...config,
                  socialMedia: { ...config.socialMedia, facebook: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
              <input
                type="url"
                value={config.socialMedia.instagram}
                onChange={(e) => setConfig({
                  ...config,
                  socialMedia: { ...config.socialMedia, instagram: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
              <input
                type="url"
                value={config.socialMedia.linkedin}
                onChange={(e) => setConfig({
                  ...config,
                  socialMedia: { ...config.socialMedia, linkedin: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">YouTube</label>
              <input
                type="url"
                value={config.socialMedia.youtube}
                onChange={(e) => setConfig({
                  ...config,
                  socialMedia: { ...config.socialMedia, youtube: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
