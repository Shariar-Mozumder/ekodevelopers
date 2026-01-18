'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Project } from '@/types'

export default function FeaturedProjects() {
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    fetch('/api/projects?featured=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProjects(data.data.slice(0, 6))
        }
      })
      .catch(console.error)
  }, [])

  if (projects.length === 0) {
    return null
  }

  return (
    <section className="section bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Discover our premium real estate developments</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="card">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.images[0] || '/images/placeholder.jpg'}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-600 text-white text-sm px-3 py-1 rounded-full">
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                <div className="flex flex-wrap gap-2 mb-3 text-sm text-gray-600">
                  <span className="bg-gray-100 px-2 py-1 rounded">{project.type}</span>
                  {project.category && (
                    <span className="bg-gray-100 px-2 py-1 rounded">{project.category}</span>
                  )}
                  <span className="bg-gray-100 px-2 py-1 rounded flex items-center gap-1">
                    <span>📍</span> {project.location}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                <Link href={`/projects/${project.slug}`} className="btn btn-primary w-full text-center">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/projects" className="btn btn-secondary">
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
