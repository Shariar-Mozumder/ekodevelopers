'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import { AboutData } from '@/types'

export default function AboutSectionPage() {
  const params = useParams()
  const section = params.section as string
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

  const renderContent = () => {
    switch (section) {
      case 'corporate-info':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-6">{aboutData.corporateInfo.title}</h2>
            <p className="text-gray-600 text-lg mb-8">{aboutData.corporateInfo.content}</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-3 text-primary-600">Mission</h3>
                <p className="text-gray-600">{aboutData.corporateInfo.mission}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-3 text-primary-600">Vision</h3>
                <p className="text-gray-600">{aboutData.corporateInfo.vision}</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-3 text-primary-600">Values</h3>
                <ul className="text-gray-600 space-y-2">
                  {aboutData.corporateInfo.values.map((value, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-primary-600">✓</span> {value}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )

      case 'leaders':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-8">Our Leaders</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aboutData.leaders.map((leader) => (
                <div key={leader.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative h-64">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold">{leader.name}</h3>
                    <p className="text-primary-600 mb-3">{leader.position}</p>
                    <p className="text-gray-600 text-sm">{leader.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'awards':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-8">Awards & Accolades</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aboutData.awards.map((award) => (
                <div key={award.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="relative h-48">
                    <Image
                      src={award.image}
                      alt={award.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold">{award.title}</h3>
                    <p className="text-primary-600">{award.year}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return <p>Section not found</p>
    }
  }

  const getTitle = () => {
    switch (section) {
      case 'corporate-info':
        return 'Corporate Information'
      case 'leaders':
        return 'Our Leaders'
      case 'awards':
        return 'Awards & Accolades'
      default:
        return 'About Us'
    }
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container mx-auto px-4">
          <h1>{getTitle()}</h1>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        {renderContent()}
      </div>
    </div>
  )
}
