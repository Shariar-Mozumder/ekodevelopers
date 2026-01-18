'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { AboutData } from '@/types'

export default function AboutPage() {
  const [aboutData, setAboutData] = useState<AboutData | null>(null)

  useEffect(() => {
    fetch('/api/about')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAboutData(data.data)
        }
      })
      .catch(console.error)
  }, [])

  if (!aboutData) {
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
          <h1>About Us</h1>
          <p>Learn more about EKO Developers</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">About EKO Developers</h2>
          <p className="text-gray-600 text-lg mb-8">{aboutData.corporateInfo.content}</p>

          <div className="grid md:grid-cols-3 gap-6">
            <Link
              href="/about/corporate-info"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2">Corporate Info</h3>
              <p className="text-gray-600">Learn about our mission, vision, and values.</p>
            </Link>
            <Link
              href="/about/leaders"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2">Our Leaders</h3>
              <p className="text-gray-600">Meet the team behind EKO Developers.</p>
            </Link>
            <Link
              href="/about/awards"
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold mb-2">Awards & Accolades</h3>
              <p className="text-gray-600">Our achievements and recognitions.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
