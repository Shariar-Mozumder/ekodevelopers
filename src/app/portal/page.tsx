'use client'

import { useState, useEffect } from 'react'
import { FaBuilding, FaMoneyBillWave, FaBell, FaEnvelope } from 'react-icons/fa'
import { CustomerProperty, Transaction, CustomerUpdate, Message } from '@/types'

export default function PortalDashboard() {
  const [properties, setProperties] = useState<CustomerProperty[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [updates, setUpdates] = useState<CustomerUpdate[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propertiesRes, transactionsRes, updatesRes, messagesRes] = await Promise.all([
          fetch('/api/customer/properties'),
          fetch('/api/customer/transactions'),
          fetch('/api/customer/updates'),
          fetch('/api/customer/messages'),
        ])

        const [propertiesData, transactionsData, updatesData, messagesData] = await Promise.all([
          propertiesRes.json(),
          transactionsRes.json(),
          updatesRes.json(),
          messagesRes.json(),
        ])

        if (propertiesData.success) setProperties(propertiesData.data)
        if (transactionsData.success) setTransactions(transactionsData.data)
        if (updatesData.success) setUpdates(updatesData.data)
        if (messagesData.success) setMessages(messagesData.data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    )
  }

  const unreadMessages = messages.filter((m) => !m.isRead).length
  const totalPaid = transactions.filter((t) => t.status === 'verified').reduce((sum, t) => sum + t.amount, 0)

  return (
    <div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">My Properties</p>
              <p className="text-3xl font-bold mt-1">{properties.length}</p>
            </div>
            <div className="bg-blue-100 p-4 rounded-full text-blue-600">
              <FaBuilding size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Paid</p>
              <p className="text-3xl font-bold mt-1">৳{totalPaid.toLocaleString()}</p>
            </div>
            <div className="bg-green-100 p-4 rounded-full text-green-600">
              <FaMoneyBillWave size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Recent Updates</p>
              <p className="text-3xl font-bold mt-1">{updates.length}</p>
            </div>
            <div className="bg-yellow-100 p-4 rounded-full text-yellow-600">
              <FaBell size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Unread Messages</p>
              <p className="text-3xl font-bold mt-1">{unreadMessages}</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-full text-purple-600">
              <FaEnvelope size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Properties Overview */}
      {properties.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-bold mb-4">My Properties</h3>
          <div className="space-y-4">
            {properties.map((property) => (
              <div key={property.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold">{property.projectName}</h4>
                    <p className="text-gray-600 text-sm">Unit: {property.unitNumber}</p>
                    <p className="text-gray-500 text-sm">{property.unitType} | {property.unitSize}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    property.status === 'handed-over' ? 'bg-green-100 text-green-700' :
                    property.status === 'ready' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {property.status.replace('-', ' ')}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Purchase Price</p>
                    <p className="font-semibold">৳{property.purchasePrice.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Paid Amount</p>
                    <p className="font-semibold text-green-600">৳{property.paidAmount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Remaining</p>
                    <p className="font-semibold text-red-600">৳{property.remainingAmount.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Updates */}
      {updates.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold mb-4">Recent Updates</h3>
          <div className="space-y-4">
            {updates.slice(0, 3).map((update) => (
              <div key={update.id} className="border-l-4 border-primary-600 pl-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    update.type === 'milestone' ? 'bg-green-100 text-green-700' :
                    update.type === 'progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {update.type}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {new Date(update.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="font-semibold">{update.title}</h4>
                <p className="text-gray-600 text-sm line-clamp-2">{update.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
