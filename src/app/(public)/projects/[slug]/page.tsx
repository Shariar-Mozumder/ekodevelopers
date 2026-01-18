'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Project } from '@/types'

const ProjectMap = dynamic(() => import('@/components/map/ProjectMap'), {
  ssr: false,
  loading: () => (
    <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
      <div className="text-center">
        <div className="spinner mb-2"></div>
        <p className="text-gray-500">Loading map...</p>
      </div>
    </div>
  ),
})

export default function ProjectDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [project, setProject] = useState<Project | null>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'gallery' | 'location'>('overview')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/projects/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProject(data.data)
        }
        setLoading(false)
      })
      .catch((error) => {
        console.error(error)
        setLoading(false)
      })

    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        setIsLoggedIn(data.success)
      })
      .catch(() => setIsLoggedIn(false))
  }, [slug])

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <Link href="/projects" className="btn btn-primary">
          Back to Projects
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <Image
          src={project.images[0] || '/images/placeholder.jpg'}
          alt={project.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <div className="text-white">
              <p className="text-sm uppercase tracking-wider mb-2">
                {project.type} {project.category && `• ${project.category}`}
              </p>
              <h1 className="text-4xl font-bold mb-2">{project.name}</h1>
              <p className="text-lg opacity-90">{project.location}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex border-b mb-6">
              {(['overview', 'progress', 'gallery', 'location'] as const).map((tab) => (
                <button
                  key={tab}
                  className={`px-6 py-3 font-semibold capitalize transition-colors ${
                    activeTab === tab
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">At a Glance</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {Object.entries(project.atAGlance).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-500 capitalize mb-1">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
                <h2 className="text-2xl font-bold mb-4">Description</h2>
                <p className="text-gray-600 leading-relaxed">{project.description}</p>
              </div>
            )}

            {activeTab === 'progress' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Project Progress</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden mb-4">
                    <div
                      className="absolute left-0 top-0 h-full bg-primary-600 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <p className="text-center text-2xl font-bold text-primary-600">
                    {project.progress}% Complete
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'gallery' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Photo Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[...project.images, ...project.gallery].map((image, index) => (
                    <div key={index} className="relative h-48 rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`${project.name} - Image ${index + 1}`}
                        fill
                        className="object-cover hover:scale-110 transition-transform"
                      />
                    </div>
                  ))}
                </div>
                {project.video && (
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Project Video</h3>
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                      {project.video.type === 'youtube' ? (
                        <iframe
                          src={project.video.url}
                          className="absolute inset-0 w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={`${project.name} Video`}
                        />
                      ) : (
                        <video
                          src={project.video.url}
                          className="w-full h-full"
                          controls
                          title={`${project.name} Video`}
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'location' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Location</h2>
                <ProjectMap
                  lat={project.coordinates.lat}
                  lng={project.coordinates.lng}
                  name={project.name}
                  address={project.atAGlance.address}
                />
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">
                    <strong>Address:</strong> {project.atAGlance.address}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-28">
              <h3 className="text-xl font-bold mb-4">Connect & Explore</h3>
              {isLoggedIn ? (
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Schedule a visit or learn more about this project.
                  </p>
                  <button className="btn btn-primary w-full">
                    Schedule Visit
                  </button>
                  {project.preBookingEnabled && (
                    <button className="btn btn-secondary w-full">
                      Pre-Book Now
                    </button>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Please login to book a visit or pre-book this project.
                  </p>
                  <Link href="/login" className="btn btn-primary w-full text-center block">
                    Login
                  </Link>
                </div>
              )}
            </div>

            {project.preBookingEnabled && !isLoggedIn && (
              <div className="bg-primary-50 rounded-lg p-6 mt-6">
                <h3 className="text-lg font-bold text-primary-800 mb-2">
                  Pre-Booking Available
                </h3>
                <p className="text-primary-700 text-sm">
                  Secure your unit with our pre-booking option.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
