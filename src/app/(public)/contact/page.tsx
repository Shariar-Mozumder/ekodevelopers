'use client'

import { useState, useEffect } from 'react'
import { FaPhone, FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa'
import { SiMessenger } from 'react-icons/si'
import { SiteConfig } from '@/types'

export default function ContactPage() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/site-config')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setConfig(data.data)
        }
      })
      .catch(console.error)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          subject: 'Contact Form Submission',
        }),
      })

      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', message: '' })
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (!config) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container mx-auto px-4">
          <h1>Contact Us</h1>
          <p>Get in touch with us for any inquiries</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                  <FaPhone />
                </div>
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <a href={`tel:${config.contact.phone}`} className="text-gray-600 hover:text-primary-600">
                    {config.contact.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                  ✉️
                </div>
                <div>
                  <h3 className="font-bold">Email</h3>
                  <a href={`mailto:${config.contact.email}`} className="text-gray-600 hover:text-primary-600">
                    {config.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                  📍
                </div>
                <div>
                  <h3 className="font-bold">Address</h3>
                  <p className="text-gray-600">{config.contact.address}</p>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-bold mt-8 mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a href={`tel:${config.contact.phone}`} className="social-icon phone-icon">
                <FaPhone />
              </a>
              <a href={config.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="social-icon whatsapp-icon">
                <FaWhatsapp />
              </a>
              <a href={config.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="social-icon facebook-icon">
                <FaFacebook />
              </a>
              <a href={config.contact.messenger} target="_blank" rel="noopener noreferrer" className="social-icon messenger-icon">
                <SiMessenger />
              </a>
              <a href={config.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="social-icon instagram-icon">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            {submitted ? (
              <div className="success-message">
                <p>Thank you for your message! We'll get back to you soon.</p>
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
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
