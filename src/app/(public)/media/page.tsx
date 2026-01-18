'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { MediaData, MediaItem } from '@/types'

export default function MediaPage() {
  const [media, setMedia] = useState<MediaData | null>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'news' | 'blogs' | 'events'>('all')

  useEffect(() => {
    fetch('/api/media')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setMedia(data.data)
        }
      })
      .catch(console.error)
  }, [])

  if (!media) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  const allItems: (MediaItem & { category: string })[] = [
    ...media.news.map((item) => ({ ...item, category: 'news' })),
    ...media.blogs.map((item) => ({ ...item, category: 'blog' })),
    ...media.events.map((item) => ({ ...item, category: 'event' })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const filteredItems = activeTab === 'all'
    ? allItems
    : allItems.filter((item) => item.category === activeTab.slice(0, -1))

  return (
    <div>
      <div className="page-hero">
        <div className="container mx-auto px-4">
          <h1>Media Center</h1>
          <p>Stay updated with our latest news, blogs, and events</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center gap-4 mb-8">
          {(['all', 'news', 'blogs', 'events'] as const).map((tab) => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-full font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={`${item.category}-${item.id}`} className="card">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full uppercase mb-3">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-3">
                  {new Date(item.date).toLocaleDateString()}
                </p>
                <p className="text-gray-600 line-clamp-3">{item.excerpt}</p>
                <button className="btn btn-secondary mt-4">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
