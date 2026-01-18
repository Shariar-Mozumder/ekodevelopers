'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Campaign } from '@/types'

export default function HeroSlider() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    fetch('/api/campaigns')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setCampaigns(data.data)
        }
      })
      .catch(console.error)
  }, [])

  useEffect(() => {
    if (campaigns.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % campaigns.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [campaigns.length])

  if (campaigns.length === 0) {
    return (
      <section className="h-[70vh] bg-gradient-to-r from-primary-600 to-primary-800 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Welcome to EKO Developers</h1>
          <p className="text-xl mb-8">Building Dreams, Creating Communities</p>
          <Link href="/projects" className="btn btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Explore Projects
          </Link>
        </div>
      </section>
    )
  }

  const currentCampaign = campaigns[currentIndex]

  return (
    <section className="relative h-[70vh] overflow-hidden">
      {currentCampaign.type === 'video' && currentCampaign.video ? (
        <div className="absolute inset-0">
          {currentCampaign.video.type === 'static' ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={currentCampaign.video.url} type="video/mp4" />
            </video>
          ) : (
            <iframe
              src={`${currentCampaign.video.url}?autoplay=1&loop=1&mute=1&controls=0`}
              className="w-full h-full"
              allow="autoplay"
              title={currentCampaign.title}
            />
          )}
        </div>
      ) : currentCampaign.image ? (
        <Image
          src={currentCampaign.image}
          alt={currentCampaign.title}
          fill
          className="object-cover transition-all duration-500"
          priority
        />
      ) : null}

      <div className="absolute inset-0 bg-black/40" />

      <div className={`absolute inset-0 flex items-center ${
        currentCampaign.textOverlay.position === 'left' ? 'justify-start' :
        currentCampaign.textOverlay.position === 'right' ? 'justify-end' : 'justify-center'
      }`}>
        <div className={`container mx-auto px-4 ${
          currentCampaign.textOverlay.position === 'center' ? 'text-center' : ''
        }`}>
          <div className={`max-w-2xl ${currentCampaign.textOverlay.position === 'right' ? 'ml-auto' : ''}`}>
            <h1 className="text-5xl font-bold text-white mb-4">
              {currentCampaign.textOverlay.title}
            </h1>
            {currentCampaign.textOverlay.subtitle && (
              <p className="text-xl text-white/90 mb-8">
                {currentCampaign.textOverlay.subtitle}
              </p>
            )}
            <Link href={currentCampaign.link} className="btn btn-primary">
              Explore Projects
            </Link>
          </div>
        </div>
      </div>

      {campaigns.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white text-2xl flex items-center justify-center"
            onClick={() => setCurrentIndex((prev) => (prev - 1 + campaigns.length) % campaigns.length)}
          >
            ‹
          </button>
          <div className="flex gap-2">
            {campaigns.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
          <button
            className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white text-2xl flex items-center justify-center"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % campaigns.length)}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
