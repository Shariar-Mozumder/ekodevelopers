'use client'

import { useState } from 'react'

export default function LandownerPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    landLocation: '',
    landArea: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/landowner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', landLocation: '', landArea: '', message: '' })
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container mx-auto px-4">
          <h1>Landowner Partnership</h1>
          <p>Partner with us to develop your land</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Why Partner With Us?</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-primary-600 text-xl">✓</span>
                <span className="text-gray-600">Transparent and fair partnership terms</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 text-xl">✓</span>
                <span className="text-gray-600">Expert development team</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 text-xl">✓</span>
                <span className="text-gray-600">Premium quality construction</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 text-xl">✓</span>
                <span className="text-gray-600">Maximum value for your land</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 text-xl">✓</span>
                <span className="text-gray-600">Proven track record</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Submit Your Land Details</h2>
            {submitted ? (
              <div className="success-message text-center">
                <p className="text-lg">Thank you for your submission!</p>
                <p className="mt-2">We'll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="landLocation">Land Location *</label>
                  <input
                    type="text"
                    id="landLocation"
                    value={formData.landLocation}
                    onChange={(e) => setFormData({ ...formData, landLocation: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="landArea">Land Area (Katha) *</label>
                  <input
                    type="text"
                    id="landArea"
                    value={formData.landArea}
                    onChange={(e) => setFormData({ ...formData, landArea: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Additional Details</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
