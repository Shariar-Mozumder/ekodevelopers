import { promises as fs } from 'fs'
import path from 'path'
import {
  Project,
  User,
  Campaign,
  Booking,
  Enquiry,
  LandownerSubmission,
  SiteConfig,
  AboutData,
  MediaData,
  Section,
  CustomerProperty,
  Transaction,
  Document,
  CustomerUpdate,
  Message,
} from '@/types'

// Base path for data files - NOT in public directory for security
const DATA_DIR = path.join(process.cwd(), 'data')

// Generic read function
async function readJsonFile<T>(filename: string): Promise<T | null> {
  try {
    const filePath = path.join(DATA_DIR, filename)
    const data = await fs.readFile(filePath, 'utf-8')
    return JSON.parse(data) as T
  } catch (error) {
    console.error(`Error reading ${filename}:`, error)
    return null
  }
}

// Generic write function
async function writeJsonFile<T>(filename: string, data: T): Promise<boolean> {
  try {
    const filePath = path.join(DATA_DIR, filename)
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8')
    return true
  } catch (error) {
    console.error(`Error writing ${filename}:`, error)
    return false
  }
}

// Projects
export async function getProjects(): Promise<Project[]> {
  const data = await readJsonFile<{ projects: Project[] }>('projects.json')
  return (data?.projects || []).sort((a, b) => a.priority - b.priority)
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects()
  return projects.find((p) => p.slug === slug) || null
}

export async function getProjectById(id: string): Promise<Project | null> {
  const projects = await getProjects()
  return projects.find((p) => p.id === id) || null
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects()
  return projects.filter((p) => p.featured)
}

export async function saveProjects(projects: Project[]): Promise<boolean> {
  return writeJsonFile('projects.json', { projects })
}

export async function createProject(project: Omit<Project, 'id' | 'createdAt'>): Promise<Project> {
  const projects = await getProjects()
  const newProject: Project = {
    ...project,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  projects.push(newProject)
  await saveProjects(projects)
  return newProject
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project | null> {
  const projects = await getProjects()
  const index = projects.findIndex((p) => p.id === id)
  if (index === -1) return null

  projects[index] = {
    ...projects[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveProjects(projects)
  return projects[index]
}

export async function deleteProject(id: string): Promise<boolean> {
  const projects = await getProjects()
  const filtered = projects.filter((p) => p.id !== id)
  if (filtered.length === projects.length) return false
  return saveProjects(filtered)
}

// Users
export async function getUsers(): Promise<User[]> {
  const data = await readJsonFile<{ users: User[] }>('users.json')
  return data?.users || []
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const users = await getUsers()
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null
}

export async function getUserById(id: string): Promise<User | null> {
  const users = await getUsers()
  return users.find((u) => u.id === id) || null
}

export async function getUserByCustomerCode(code: string): Promise<User | null> {
  const users = await getUsers()
  return users.find((u) => u.customerCode === code) || null
}

export async function saveUsers(users: User[]): Promise<boolean> {
  return writeJsonFile('users.json', { users })
}

export async function createUser(user: Omit<User, 'id' | 'createdAt'>): Promise<User> {
  const users = await getUsers()
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  await saveUsers(users)
  return newUser
}

export async function updateUser(id: string, updates: Partial<User>): Promise<User | null> {
  const users = await getUsers()
  const index = users.findIndex((u) => u.id === id)
  if (index === -1) return null

  users[index] = {
    ...users[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveUsers(users)
  return users[index]
}

export async function deleteUser(id: string): Promise<boolean> {
  const users = await getUsers()
  const filtered = users.filter((u) => u.id !== id)
  if (filtered.length === users.length) return false
  return saveUsers(filtered)
}

// Campaigns
export async function getCampaigns(): Promise<Campaign[]> {
  const data = await readJsonFile<{ campaigns: Campaign[] }>('campaigns.json')
  return (data?.campaigns || [])
    .filter((c) => c.active)
    .sort((a, b) => a.priority - b.priority)
}

export async function getAllCampaigns(): Promise<Campaign[]> {
  const data = await readJsonFile<{ campaigns: Campaign[] }>('campaigns.json')
  return (data?.campaigns || []).sort((a, b) => a.priority - b.priority)
}

export async function saveCampaigns(campaigns: Campaign[]): Promise<boolean> {
  return writeJsonFile('campaigns.json', { campaigns })
}

export async function createCampaign(campaign: Omit<Campaign, 'id' | 'createdAt'>): Promise<Campaign> {
  const data = await readJsonFile<{ campaigns: Campaign[] }>('campaigns.json')
  const campaigns = data?.campaigns || []
  const newCampaign: Campaign = {
    ...campaign,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  campaigns.push(newCampaign)
  await saveCampaigns(campaigns)
  return newCampaign
}

export async function updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign | null> {
  const data = await readJsonFile<{ campaigns: Campaign[] }>('campaigns.json')
  const campaigns = data?.campaigns || []
  const index = campaigns.findIndex((c) => c.id === id)
  if (index === -1) return null

  campaigns[index] = {
    ...campaigns[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveCampaigns(campaigns)
  return campaigns[index]
}

export async function deleteCampaign(id: string): Promise<boolean> {
  const data = await readJsonFile<{ campaigns: Campaign[] }>('campaigns.json')
  const campaigns = data?.campaigns || []
  const filtered = campaigns.filter((c) => c.id !== id)
  if (filtered.length === campaigns.length) return false
  return saveCampaigns(filtered)
}

// Site Config
export async function getSiteConfig(): Promise<SiteConfig | null> {
  return readJsonFile<SiteConfig>('site-config.json')
}

export async function updateSiteConfig(config: SiteConfig): Promise<boolean> {
  return writeJsonFile('site-config.json', config)
}

// About
export async function getAbout(): Promise<AboutData | null> {
  return readJsonFile<AboutData>('about.json')
}

export async function updateAbout(about: AboutData): Promise<boolean> {
  return writeJsonFile('about.json', about)
}

// Media
export async function getMedia(): Promise<MediaData | null> {
  return readJsonFile<MediaData>('media.json')
}

export async function updateMedia(media: MediaData): Promise<boolean> {
  return writeJsonFile('media.json', media)
}

// Media Items (flattened CRUD for admin)
interface MediaItem {
  id: string
  title: string
  type: 'news' | 'blog' | 'event'
  slug?: string
  date: string
  image: string
  excerpt: string
  content: string
  published?: boolean
  createdAt?: string
  updatedAt?: string
}

export async function getAllMediaItems(): Promise<MediaItem[]> {
  const media = await getMedia()
  if (!media) return []

  const allItems: MediaItem[] = [
    ...media.news.map((item) => ({ ...item, type: 'news' as const, published: true })),
    ...media.blogs.map((item) => ({ ...item, type: 'blog' as const, published: true })),
    ...media.events.map((item) => ({ ...item, type: 'event' as const, published: true })),
  ]

  return allItems.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getMediaItemById(id: string): Promise<MediaItem | null> {
  const items = await getAllMediaItems()
  return items.find((item) => item.id === id) || null
}

export async function createMediaItem(item: Omit<MediaItem, 'id' | 'createdAt'>): Promise<MediaItem> {
  const media = await getMedia()
  if (!media) throw new Error('Media data not found')

  const newItem: MediaItem = {
    ...item,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }

  // Add to the appropriate array based on type
  if (item.type === 'news') {
    media.news.push(newItem as MediaData['news'][0])
  } else if (item.type === 'blog') {
    media.blogs.push(newItem as MediaData['blogs'][0])
  } else if (item.type === 'event') {
    media.events.push(newItem as MediaData['events'][0])
  }

  await updateMedia(media)
  return newItem
}

export async function updateMediaItem(id: string, updates: Partial<MediaItem>): Promise<MediaItem | null> {
  const media = await getMedia()
  if (!media) return null

  // Find and update in the appropriate array
  let found = false
  let updatedItem: MediaItem | null = null

  for (const arr of [media.news, media.blogs, media.events]) {
    const index = arr.findIndex((item) => item.id === id)
    if (index !== -1) {
      arr[index] = {
        ...arr[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      }
      updatedItem = arr[index] as MediaItem
      found = true
      break
    }
  }

  if (!found) return null

  await updateMedia(media)
  return updatedItem
}

export async function deleteMediaItem(id: string): Promise<boolean> {
  const media = await getMedia()
  if (!media) return false

  const originalLength = media.news.length + media.blogs.length + media.events.length

  media.news = media.news.filter((item) => item.id !== id)
  media.blogs = media.blogs.filter((item) => item.id !== id)
  media.events = media.events.filter((item) => item.id !== id)

  const newLength = media.news.length + media.blogs.length + media.events.length

  if (newLength === originalLength) return false

  return updateMedia(media)
}

// Sections
export async function getSections(): Promise<Section[]> {
  const data = await readJsonFile<{ sections: Section[] }>('sections.json')
  return (data?.sections || [])
    .filter((s) => s.active)
    .sort((a, b) => a.priority - b.priority)
}

export async function saveSections(sections: Section[]): Promise<boolean> {
  return writeJsonFile('sections.json', { sections })
}

// Bookings
export async function getBookings(): Promise<Booking[]> {
  const data = await readJsonFile<{ bookings: Booking[] }>('bookings.json')
  return data?.bookings || []
}

export async function saveBookings(bookings: Booking[]): Promise<boolean> {
  return writeJsonFile('bookings.json', { bookings })
}

export async function createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> {
  const bookings = await getBookings()
  const newBooking: Booking = {
    ...booking,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  bookings.push(newBooking)
  await saveBookings(bookings)
  return newBooking
}

export async function updateBooking(id: string, updates: Partial<Booking>): Promise<Booking | null> {
  const bookings = await getBookings()
  const index = bookings.findIndex((b) => b.id === id)
  if (index === -1) return null

  bookings[index] = {
    ...bookings[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveBookings(bookings)
  return bookings[index]
}

// Enquiries
export async function getEnquiries(): Promise<Enquiry[]> {
  const data = await readJsonFile<{ enquiries: Enquiry[] }>('enquiries.json')
  return data?.enquiries || []
}

export async function saveEnquiries(enquiries: Enquiry[]): Promise<boolean> {
  return writeJsonFile('enquiries.json', { enquiries })
}

export async function createEnquiry(enquiry: Omit<Enquiry, 'id' | 'createdAt'>): Promise<Enquiry> {
  const enquiries = await getEnquiries()
  const newEnquiry: Enquiry = {
    ...enquiry,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  enquiries.push(newEnquiry)
  await saveEnquiries(enquiries)
  return newEnquiry
}

export async function updateEnquiry(id: string, updates: Partial<Enquiry>): Promise<Enquiry | null> {
  const enquiries = await getEnquiries()
  const index = enquiries.findIndex((e) => e.id === id)
  if (index === -1) return null

  enquiries[index] = {
    ...enquiries[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveEnquiries(enquiries)
  return enquiries[index]
}

// Landowner Submissions
export async function getLandownerSubmissions(): Promise<LandownerSubmission[]> {
  const data = await readJsonFile<{ submissions: LandownerSubmission[] }>('landowner-submissions.json')
  return data?.submissions || []
}

export async function saveLandownerSubmissions(submissions: LandownerSubmission[]): Promise<boolean> {
  return writeJsonFile('landowner-submissions.json', { submissions })
}

export async function createLandownerSubmission(
  submission: Omit<LandownerSubmission, 'id' | 'createdAt'>
): Promise<LandownerSubmission> {
  const submissions = await getLandownerSubmissions()
  const newSubmission: LandownerSubmission = {
    ...submission,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  submissions.push(newSubmission)
  await saveLandownerSubmissions(submissions)
  return newSubmission
}

// Customer Properties
export async function getCustomerProperties(): Promise<CustomerProperty[]> {
  const data = await readJsonFile<{ properties: CustomerProperty[] }>('customer-properties.json')
  return data?.properties || []
}

export async function getCustomerPropertiesByCustomerId(customerId: string): Promise<CustomerProperty[]> {
  const properties = await getCustomerProperties()
  return properties.filter((p) => p.customerId === customerId)
}

export async function saveCustomerProperties(properties: CustomerProperty[]): Promise<boolean> {
  return writeJsonFile('customer-properties.json', { properties })
}

export async function createCustomerProperty(
  property: Omit<CustomerProperty, 'id' | 'createdAt'>
): Promise<CustomerProperty> {
  const properties = await getCustomerProperties()
  const newProperty: CustomerProperty = {
    ...property,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  properties.push(newProperty)
  await saveCustomerProperties(properties)
  return newProperty
}

export async function updateCustomerProperty(
  id: string,
  updates: Partial<CustomerProperty>
): Promise<CustomerProperty | null> {
  const properties = await getCustomerProperties()
  const index = properties.findIndex((p) => p.id === id)
  if (index === -1) return null

  properties[index] = {
    ...properties[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveCustomerProperties(properties)
  return properties[index]
}

// Transactions
export async function getTransactions(): Promise<Transaction[]> {
  const data = await readJsonFile<{ transactions: Transaction[] }>('transactions.json')
  return data?.transactions || []
}

export async function getTransactionsByCustomerId(customerId: string): Promise<Transaction[]> {
  const transactions = await getTransactions()
  return transactions.filter((t) => t.customerId === customerId)
}

export async function saveTransactions(transactions: Transaction[]): Promise<boolean> {
  return writeJsonFile('transactions.json', { transactions })
}

export async function createTransaction(
  transaction: Omit<Transaction, 'id' | 'createdAt'>
): Promise<Transaction> {
  const transactions = await getTransactions()
  const newTransaction: Transaction = {
    ...transaction,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  transactions.push(newTransaction)
  await saveTransactions(transactions)
  return newTransaction
}

export async function updateTransaction(
  id: string,
  updates: Partial<Transaction>
): Promise<Transaction | null> {
  const transactions = await getTransactions()
  const index = transactions.findIndex((t) => t.id === id)
  if (index === -1) return null

  transactions[index] = {
    ...transactions[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  await saveTransactions(transactions)
  return transactions[index]
}

// Documents
export async function getDocuments(): Promise<Document[]> {
  const data = await readJsonFile<{ documents: Document[] }>('documents.json')
  return data?.documents || []
}

export async function getDocumentsByCustomerId(customerId: string): Promise<Document[]> {
  const documents = await getDocuments()
  return documents.filter((d) => d.customerId === customerId)
}

export async function saveDocuments(documents: Document[]): Promise<boolean> {
  return writeJsonFile('documents.json', { documents })
}

export async function createDocument(document: Omit<Document, 'id' | 'createdAt'>): Promise<Document> {
  const documents = await getDocuments()
  const newDocument: Document = {
    ...document,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  documents.push(newDocument)
  await saveDocuments(documents)
  return newDocument
}

// Customer Updates
export async function getCustomerUpdates(): Promise<CustomerUpdate[]> {
  const data = await readJsonFile<{ updates: CustomerUpdate[] }>('customer-updates.json')
  return data?.updates || []
}

export async function getCustomerUpdatesByCustomerId(customerId: string): Promise<CustomerUpdate[]> {
  const updates = await getCustomerUpdates()
  // Get updates specifically for this customer or general project updates
  return updates.filter((u) => u.customerId === customerId || u.customerId === null)
}

export async function getCustomerUpdatesByProjectId(projectId: string): Promise<CustomerUpdate[]> {
  const updates = await getCustomerUpdates()
  return updates.filter((u) => u.projectId === projectId)
}

export async function saveCustomerUpdates(updates: CustomerUpdate[]): Promise<boolean> {
  return writeJsonFile('customer-updates.json', { updates })
}

export async function createCustomerUpdate(
  update: Omit<CustomerUpdate, 'id' | 'createdAt'>
): Promise<CustomerUpdate> {
  const updates = await getCustomerUpdates()
  const newUpdate: CustomerUpdate = {
    ...update,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  updates.push(newUpdate)
  await saveCustomerUpdates(updates)
  return newUpdate
}

export async function updateCustomerUpdate(
  id: string,
  updateData: Partial<CustomerUpdate>
): Promise<CustomerUpdate | null> {
  const updates = await getCustomerUpdates()
  const index = updates.findIndex((u) => u.id === id)
  if (index === -1) return null

  updates[index] = {
    ...updates[index],
    ...updateData,
    updatedAt: new Date().toISOString(),
  }
  await saveCustomerUpdates(updates)
  return updates[index]
}

export async function deleteCustomerUpdate(id: string): Promise<boolean> {
  const updates = await getCustomerUpdates()
  const filtered = updates.filter((u) => u.id !== id)
  if (filtered.length === updates.length) return false
  return saveCustomerUpdates(filtered)
}

export async function getCustomerUpdateById(id: string): Promise<CustomerUpdate | null> {
  const updates = await getCustomerUpdates()
  return updates.find((u) => u.id === id) || null
}

// Messages
export async function getMessages(): Promise<Message[]> {
  const data = await readJsonFile<{ messages: Message[] }>('messages.json')
  return data?.messages || []
}

export async function getMessagesByCustomerId(customerId: string): Promise<Message[]> {
  const messages = await getMessages()
  return messages.filter((m) => m.customerId === customerId)
}

export async function saveMessages(messages: Message[]): Promise<boolean> {
  return writeJsonFile('messages.json', { messages })
}

export async function createMessage(message: Omit<Message, 'id' | 'createdAt'>): Promise<Message> {
  const messages = await getMessages()
  const newMessage: Message = {
    ...message,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  messages.push(newMessage)
  await saveMessages(messages)
  return newMessage
}

export async function markMessageAsRead(id: string): Promise<Message | null> {
  const messages = await getMessages()
  const index = messages.findIndex((m) => m.id === id)
  if (index === -1) return null

  messages[index].isRead = true
  await saveMessages(messages)
  return messages[index]
}
