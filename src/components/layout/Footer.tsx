'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaPhone, FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa'
import { SiMessenger } from 'react-icons/si'
import { SiteConfig } from '@/types'

export default function Footer() {
  const [config, setConfig] = useState<SiteConfig | null>(null)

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

  if (!config) return null

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Image
              src={config.site.logo}
              alt={config.site.name}
              width={600}
              height={150}
              className="h-16 w-auto mb-4 brightness-0 invert object-contain"
              style={{ maxWidth: '400px' }}
            />
            <p className="text-gray-400 mb-4">{config.site.tagline}</p>
            <div className="flex gap-2">
              <a
                href={`tel:${config.contact.phone}`}
                className="social-icon phone-icon"
                aria-label="Phone"
              >
                <FaPhone size={16} />
              </a>
              <a
                href={config.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon whatsapp-icon"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={16} />
              </a>
              <a
                href={config.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon facebook-icon"
                aria-label="Facebook"
              >
                <FaFacebook size={16} />
              </a>
              <a
                href={config.contact.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon messenger-icon"
                aria-label="Messenger"
              >
                <SiMessenger size={16} />
              </a>
              <a
                href={config.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon instagram-icon"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/projects" className="text-gray-400 hover:text-white">Projects</Link></li>
              <li><Link href="/media" className="text-gray-400 hover:text-white">Media Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <span>Phone:</span> {config.contact.phone}
              </li>
              <li className="flex items-center gap-2">
                <span>Email:</span> {config.contact.email}
              </li>
              <li className="flex items-start gap-2">
                <span>Address:</span> {config.contact.address}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/projects?type=Residential" className="text-gray-400 hover:text-white">Residential</Link></li>
              <li><Link href="/projects?type=Commercial" className="text-gray-400 hover:text-white">Commercial</Link></li>
              <li><Link href="/projects?type=LandShare" className="text-gray-400 hover:text-white">LandShare</Link></li>
              <li><Link href="/landowner" className="text-gray-400 hover:text-white">Landowner</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} {config.site.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
