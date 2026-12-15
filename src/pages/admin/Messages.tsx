/**
 * Admin Contact Messages page
 */

import { useEffect, useState } from 'react'
import { getContactMessages, markMessageRead } from '../../services/api'
import { ContactMessage } from '../../types'

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    getContactMessages()
      .then((res) => setMessages(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const handleMarkRead = async (id: string) => {
    try {
      await markMessageRead(id)
      load()
    } catch {
      alert('Failed to update')
    }
  }

  if (loading) return <p className="text-gray-500">Loading...</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Contact Messages</h1>

      <div className="space-y-4">
        {messages.length === 0 && <p className="text-gray-500">No messages yet.</p>}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`bg-white border rounded-lg p-4 ${!msg.isRead ? 'border-l-4 border-l-primary-600' : ''}`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{msg.subject}</p>
                <p className="text-sm text-gray-500">
                  From: {msg.name} ({msg.email})
                  {msg.phone && ` · ${msg.phone}`}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>
              {!msg.isRead && (
                <button
                  onClick={() => handleMarkRead(msg.id)}
                  className="text-xs text-primary-700 hover:underline"
                >
                  Mark as read
                </button>
              )}
            </div>
            <p className="mt-3 text-sm text-gray-700 whitespace-pre-line">{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
