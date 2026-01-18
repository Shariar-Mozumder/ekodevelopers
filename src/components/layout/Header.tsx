'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { FaPhone, FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa'
import { SiMessenger } from 'react-icons/si'
import { SiteConfig } from '@/types'

export default function Header() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null)
  const pathname = usePathname()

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (dropdownOpen && !target.closest('.dropdown') && !target.closest('.dropdown-toggle')) {
        setDropdownOpen(null)
      }
    }

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [dropdownOpen])

  if (!config) return null

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between h-24">
            <Link href="/" className="flex items-center">
              <Image
                src={config.site.logo}
                alt={config.site.name}
                width={400}
                height={100}
                className="h-auto w-auto object-contain"
                style={{ maxHeight: '80px' }}
                priority
              />
            </Link>

            <button
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`block h-0.5 bg-gray-600 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block h-0.5 bg-gray-600 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block h-0.5 bg-gray-600 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>

            <ul className={`lg:flex items-center gap-6 ${isMenuOpen ? 'absolute top-24 left-0 right-0 bg-white shadow-lg p-4 flex flex-col' : 'hidden'}`}>
              {config.navigation.menuItems.map((item) => (
                <li key={item.path} className="relative">
                  {item.type === 'dropdown' ? (
                    <div className="dropdown">
                      <button
                        className="flex items-center gap-1 py-2 text-gray-700 hover:text-primary-600"
                        onClick={() => setDropdownOpen(dropdownOpen === item.label ? null : item.label)}
                      >
                        {item.label} <span className="text-xs">▼</span>
                      </button>
                      <ul className={`lg:absolute lg:top-full lg:left-0 lg:bg-white lg:shadow-lg lg:rounded-lg lg:py-2 lg:min-w-48 ${dropdownOpen === item.label ? 'block' : 'hidden'}`}>
                        {item.children?.map((child) => (
                          <li key={child.path}>
                            <Link
                              href={child.path}
                              className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600"
                              onClick={() => {
                                setIsMenuOpen(false)
                                setDropdownOpen(null)
                              }}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.path}
                      className={`py-2 text-gray-700 hover:text-primary-600 ${pathname === item.path ? 'text-primary-600 font-semibold' : ''}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/login"
                  className="btn btn-primary text-sm"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
        <a
          href={`tel:${config.contact.phone}`}
          className="social-icon phone-icon"
          aria-label="Phone"
        >
          <FaPhone />
        </a>
        <a
          href={config.contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon whatsapp-icon"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>
        <a
          href={config.socialMedia.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon facebook-icon"
          aria-label="Facebook"
        >
          <FaFacebook />
        </a>
        <a
          href={config.contact.messenger}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon messenger-icon"
          aria-label="Messenger"
        >
          <SiMessenger />
        </a>
        <a
          href={config.socialMedia.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon instagram-icon"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
      </div>
    </>
  )
}
