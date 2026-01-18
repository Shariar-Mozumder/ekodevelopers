'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { FaSearch, FaHeart, FaRegHeart } from 'react-icons/fa'
import { Project } from '@/types'

export default function ProjectsPage() {
  const searchParams = useSearchParams()
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [favorites, setFavorites] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    status: searchParams.get('status') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
  })

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProjects(data.data)
        }
      })
      .catch(console.error)

    const savedFavorites = localStorage.getItem('favorites')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  useEffect(() => {
    let filtered = [...projects]

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filters.type) {
      filtered = filtered.filter((p) => p.type === filters.type)
    }
    if (filters.status) {
      filtered = filtered.filter((p) => p.status === filters.status)
    }
    if (filters.location) {
      filtered = filtered.filter((p) => p.location === filters.location)
    }
    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category)
    }

    setFilteredProjects(filtered)
  }, [projects, searchTerm, filters])

  const toggleFavorite = (projectId: string) => {
    const newFavorites = favorites.includes(projectId)
      ? favorites.filter((id) => id !== projectId)
      : [...favorites, projectId]
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  const uniqueTypes = [...new Set(projects.map((p) => p.type))]
  const uniqueStatuses = [...new Set(projects.map((p) => p.status))]
  const uniqueLocations = [...new Set(projects.map((p) => p.location))]

  return (
    <div>
      <div className="page-hero">
        <div className="container mx-auto px-4">
          <h1>Our Projects</h1>
          <p>Discover our premium real estate developments</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            <div className="flex flex-wrap gap-4">
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Types</option>
                {uniqueTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Status</option>
                {uniqueStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <select
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Locations</option>
                {uniqueLocations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              <button
                className="btn btn-secondary"
                onClick={() => setFilters({ type: '', status: '', location: '', category: '' })}
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        <p className="text-gray-600 mb-6">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'} Found
        </p>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No projects found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="card">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.images[0] || '/images/placeholder.jpg'}
                    alt={project.name}
                    fill
                    className="object-cover"
                  />
                  <button
                    className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                    onClick={() => toggleFavorite(project.id)}
                  >
                    {favorites.includes(project.id) ? (
                      <FaHeart className="text-red-500" />
                    ) : (
                      <FaRegHeart className="text-gray-400" />
                    )}
                  </button>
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
                    <span className="flex items-center gap-1">📍 {project.location}</span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                  <Link href={`/projects/${project.slug}`} className="btn btn-primary w-full text-center">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
