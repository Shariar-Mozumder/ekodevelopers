// Project types
export interface Project {
  id: string
  name: string
  slug: string
  type: string
  category: string
  status: string
  location: string
  priority: number
  featured: boolean
  preBookingEnabled: boolean
  coordinates: {
    lat: number
    lng: number
  }
  atAGlance: {
    address: string
    type: string
    landArea: string
    levels: string
    apartmentSize: string
    unitsPerLevel: string
    units: string
    parkings: string
    elevator: string
    staircase: string
    bedroom: string
    handover: string
  }
  images: string[]
  video: {
    type: 'youtube' | 'static'
    url: string
  } | null
  description: string
  progress: number
  gallery: string[]
  createdAt?: string
  updatedAt?: string
}

// Campaign types
export interface Campaign {
  id: string
  title: string
  subtitle: string
  type: 'slider' | 'video'
  priority: number
  active: boolean
  image: string | null
  video: {
    type: 'static' | 'youtube'
    url: string
    autoplay?: boolean
    loop?: boolean
    muted?: boolean
  } | null
  textOverlay: {
    title: string
    subtitle: string
    position: 'center' | 'left' | 'right'
  }
  link: string
  createdAt?: string
  updatedAt?: string
}

// User types - Enhanced with password hash and customer code
export interface User {
  id: string
  email: string
  passwordHash: string
  name: string
  phone: string
  role: 'admin' | 'customer'
  customerCode?: string  // e.g., "EKO-2024-0001"
  assignedProjects?: string[]
  status: 'active' | 'inactive'
  createdAt: string
  updatedAt?: string
}

// For API responses - exclude sensitive data
export interface PublicUser {
  id: string
  email: string
  name: string
  phone: string
  role: 'admin' | 'customer'
  customerCode?: string
  status: 'active' | 'inactive'
  assignedProjects?: string[]
}

// Customer Property - Links customers to their units
export interface CustomerProperty {
  id: string
  customerId: string
  customerCode: string
  projectId: string
  projectName: string
  unitNumber: string  // e.g., "A-501"
  unitType: string    // e.g., "3 Bedroom"
  unitSize: string    // e.g., "1485 sft"
  floor: string
  purchaseDate: string
  purchasePrice: number
  paidAmount: number
  remainingAmount: number
  status: 'booked' | 'under-construction' | 'ready' | 'handed-over'
  photos: string[]  // Unit-specific photos
  createdAt: string
  updatedAt?: string
}

// Transaction - Payment records
export interface Transaction {
  id: string
  customerId: string
  propertyId: string
  amount: number
  paymentMethod: 'bank-transfer' | 'check' | 'cash' | 'online'
  paymentReference: string
  paymentDate: string
  description: string
  receiptUrl?: string
  status: 'pending' | 'verified' | 'rejected'
  createdAt: string
  updatedAt?: string
}

// Document - Customer documents
export interface Document {
  id: string
  customerId: string
  propertyId?: string
  title: string
  type: 'agreement' | 'receipt' | 'deed' | 'other'
  fileUrl: string
  uploadedAt: string
  createdAt: string
}

// Customer Update - Progress updates from admin
export interface CustomerUpdate {
  id: string
  customerId?: string  // null = all customers of project
  projectId: string
  title: string
  content: string
  photos: string[]
  type: 'progress' | 'announcement' | 'milestone'
  createdAt: string
  updatedAt?: string
}

// Message - Admin to customer communications
export interface Message {
  id: string
  customerId: string
  fromAdmin: boolean
  subject: string
  content: string
  attachments: string[]
  isRead: boolean
  createdAt: string
}

// Booking types
export interface Booking {
  id: string
  userId?: string
  projectId: string
  projectName: string
  name: string
  email: string
  phone: string
  message: string
  type: 'visit' | 'pre-booking'
  preferredDate?: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  createdAt: string
  updatedAt?: string
}

// Enquiry types
export interface Enquiry {
  id: string
  name: string
  email: string
  phone: string
  subject: string
  message: string
  status: 'new' | 'in-progress' | 'resolved'
  createdAt: string
  updatedAt?: string
}

// Landowner submission
export interface LandownerSubmission {
  id: string
  name: string
  email: string
  phone: string
  landLocation: string
  landArea: string
  message?: string
  status: 'new' | 'contacted' | 'in-discussion' | 'closed'
  createdAt: string
  updatedAt?: string
}

// Site config types
export interface SiteConfig {
  site: {
    name: string
    tagline: string
    logo: string
    logoColored: string
    favicon: string
  }
  socialMedia: {
    facebook: string
    twitter: string
    instagram: string
    linkedin: string
    youtube: string
  }
  contact: {
    phone: string
    email: string
    address: string
    hotline: string
    messenger: string
    whatsapp: string
  }
  navigation: {
    menuItems: MenuItem[]
  }
}

export interface MenuItem {
  label: string
  path: string
  type?: 'link' | 'dropdown'
  children?: MenuChildItem[]
}

export interface MenuChildItem {
  label: string
  path: string
}

// About page types
export interface AboutData {
  corporateInfo: {
    title: string
    content: string
    mission: string
    vision: string
    values: string[]
  }
  leaders: Leader[]
  awards: Award[]
}

export interface Leader {
  id: string
  name: string
  position: string
  image: string
  bio: string
}

export interface Award {
  id: string
  title: string
  year: string
  image: string
}

// Media types
export interface MediaItem {
  id: string
  title: string
  type: 'news' | 'blog' | 'event'
  date: string
  image: string
  excerpt: string
  content: string
  createdAt?: string
  updatedAt?: string
}

export interface MediaData {
  news: MediaItem[]
  blogs: MediaItem[]
  events: MediaItem[]
}

// Section configuration for homepage
export interface Section {
  id: string
  component: string
  title?: string
  subtitle?: string
  active: boolean
  priority: number
}

// JWT Payload
export interface JWTPayload {
  userId: string
  email: string
  role: 'admin' | 'customer'
  customerCode?: string
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
