import { z } from 'zod'

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  role: z.enum(['admin', 'customer']),
})

// Project schemas
export const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  slug: z.string().min(1, 'Project slug is required'),
  type: z.string().min(1, 'Project type is required'),
  category: z.string().optional().default(''),
  status: z.string().min(1, 'Project status is required'),
  location: z.string().min(1, 'Location is required'),
  priority: z.number().int().positive(),
  featured: z.boolean(),
  preBookingEnabled: z.boolean(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  atAGlance: z.object({
    address: z.string(),
    type: z.string(),
    landArea: z.string(),
    levels: z.string(),
    apartmentSize: z.string(),
    unitsPerLevel: z.string(),
    units: z.string(),
    parkings: z.string(),
    elevator: z.string(),
    staircase: z.string(),
    bedroom: z.string(),
    handover: z.string(),
  }),
  images: z.array(z.string()),
  video: z
    .object({
      type: z.enum(['youtube', 'static']),
      url: z.string().url(),
    })
    .nullable(),
  description: z.string(),
  progress: z.number().min(0).max(100),
  gallery: z.array(z.string()),
})

// Campaign schemas
export const campaignSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  subtitle: z.string().optional().default(''),
  type: z.enum(['slider', 'video']),
  priority: z.number().int().positive(),
  active: z.boolean(),
  image: z.string().nullable(),
  video: z
    .object({
      type: z.enum(['static', 'youtube']),
      url: z.string().url(),
      autoplay: z.boolean().optional(),
      loop: z.boolean().optional(),
      muted: z.boolean().optional(),
    })
    .nullable(),
  textOverlay: z.object({
    title: z.string(),
    subtitle: z.string(),
    position: z.enum(['center', 'left', 'right']),
  }),
  link: z.string(),
})

// Booking schemas
export const bookingSchema = z.object({
  projectId: z.string().min(1, 'Project is required'),
  projectName: z.string().min(1, 'Project name is required'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  message: z.string().optional().default(''),
  type: z.enum(['visit', 'pre-booking']),
  preferredDate: z.string().optional(),
})

// Enquiry schemas
export const enquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

// Landowner submission schema
export const landownerSubmissionSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  landLocation: z.string().min(5, 'Land location is required'),
  landArea: z.string().min(1, 'Land area is required'),
  message: z.string().optional().default(''),
})

// Customer Property schemas
export const customerPropertySchema = z.object({
  customerId: z.string().min(1, 'Customer ID is required'),
  customerCode: z.string().min(1, 'Customer code is required'),
  projectId: z.string().min(1, 'Project ID is required'),
  projectName: z.string().min(1, 'Project name is required'),
  unitNumber: z.string().min(1, 'Unit number is required'),
  unitType: z.string().min(1, 'Unit type is required'),
  unitSize: z.string().min(1, 'Unit size is required'),
  floor: z.string().min(1, 'Floor is required'),
  purchaseDate: z.string().min(1, 'Purchase date is required'),
  purchasePrice: z.number().positive('Purchase price must be positive'),
  paidAmount: z.number().min(0, 'Paid amount cannot be negative'),
  remainingAmount: z.number().min(0, 'Remaining amount cannot be negative'),
  status: z.enum(['booked', 'under-construction', 'ready', 'handed-over']),
  photos: z.array(z.string()).default([]),
})

// Transaction schemas
export const transactionSchema = z.object({
  customerId: z.string().min(1, 'Customer ID is required'),
  propertyId: z.string().min(1, 'Property ID is required'),
  amount: z.number().positive('Amount must be positive'),
  paymentMethod: z.enum(['bank-transfer', 'check', 'cash', 'online']),
  paymentReference: z.string().min(1, 'Payment reference is required'),
  paymentDate: z.string().min(1, 'Payment date is required'),
  description: z.string().optional().default(''),
  receiptUrl: z.string().optional(),
  status: z.enum(['pending', 'verified', 'rejected']),
})

// Customer Update schemas
export const customerUpdateSchema = z.object({
  customerId: z.string().nullable().optional(),
  projectId: z.string().min(1, 'Project ID is required'),
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  photos: z.array(z.string()).default([]),
  type: z.enum(['progress', 'announcement', 'milestone']),
})

// Message schemas
export const messageSchema = z.object({
  customerId: z.string().min(1, 'Customer ID is required'),
  subject: z.string().min(1, 'Subject is required'),
  content: z.string().min(1, 'Content is required'),
  attachments: z.array(z.string()).default([]),
})

// User create schema (for admin)
export const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Phone number must be at least 10 characters'),
  role: z.enum(['admin', 'customer']),
  assignedProjects: z.array(z.string()).optional().default([]),
})

// Site config schemas
export const siteConfigSchema = z.object({
  site: z.object({
    name: z.string().min(1),
    tagline: z.string(),
    logo: z.string(),
    logoColored: z.string(),
    favicon: z.string(),
  }),
  socialMedia: z.object({
    facebook: z.string(),
    twitter: z.string(),
    instagram: z.string(),
    linkedin: z.string(),
    youtube: z.string(),
  }),
  contact: z.object({
    phone: z.string(),
    email: z.string().email(),
    address: z.string(),
    hotline: z.string(),
    messenger: z.string(),
    whatsapp: z.string(),
  }),
  navigation: z.object({
    menuItems: z.array(
      z.object({
        label: z.string(),
        path: z.string(),
        type: z.enum(['link', 'dropdown']).optional(),
        children: z
          .array(
            z.object({
              label: z.string(),
              path: z.string(),
            })
          )
          .optional(),
      })
    ),
  }),
})

// Helper function for validation
export function validateData<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; error: string } {
  try {
    const result = schema.parse(data)
    return { success: true, data: result }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors.map((e) => e.message).join(', ') }
    }
    return { success: false, error: 'Validation failed' }
  }
}
