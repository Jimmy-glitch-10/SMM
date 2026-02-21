'use client'

import { useState } from 'react'
import { Heart, MessageSquare, Share2, MoreHorizontal, Search, Filter } from 'lucide-react'

const inboxMessages = [
  {
    id: 1,
    author: '@customer123',
    platform: 'Instagram',
    message: 'Love your new product! Can you tell me more about the pricing?',
    sentiment: 'positive',
    timestamp: '2 minutes ago',
    avatar: 'https://avatar.vercel.sh/customer1',
  },
  {
    id: 2,
    author: '@john_business',
    platform: 'LinkedIn',
    message: 'Interested in partnership opportunities. Let\'s chat!',
    sentiment: 'neutral',
    timestamp: '15 minutes ago',
    avatar: 'https://avatar.vercel.sh/john',
  },
  {
    id: 3,
    author: '@frustrated_user',
    platform: 'Twitter',
    message: 'Why is your support team not responding? This is unacceptable.',
    sentiment: 'negative',
    timestamp: '1 hour ago',
    avatar: 'https://avatar.vercel.sh/frustrated',
  },
  {
    id: 4,
    author: '@media_outlet',
    platform: 'Twitter',
    message: 'Want to feature your company in our next article. interested?',
    sentiment: 'positive',
    timestamp: '3 hours ago',
    avatar: 'https://avatar.vercel.sh/media',
  },
]

const sentimentColors = {
  positive: 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300',
  neutral: 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300',
  negative: 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300',
}

export function SmartInbox() {
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null)
  const [replies, setReplies] = useState<Record<number, string>>({})

  const handleReply = (id: number, reply: string) => {
    setReplies((prev) => ({ ...prev, [id]: reply }))
    console.log('Reply sent:', reply)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Messages List */}
      <div className="lg:col-span-2 space-y-4">
        {/* Search and Filter */}
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search messages..."
              className="input-base pl-10 w-full"
            />
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>

        {/* Messages */}
        <div className="space-y-3">
          {inboxMessages.map((msg) => (
            <div
              key={msg.id}
              onClick={() => setSelectedMessage(msg.id)}
              className={`card cursor-pointer transition-all hover:shadow-md ${
                selectedMessage === msg.id ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className="flex items-start space-x-3 mb-3">
                <img
                  src={msg.avatar}
                  alt={msg.author}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-slate-900 dark:text-white truncate">
                      {msg.author}
                    </h4>
                    <span className="text-xs text-slate-500">{msg.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{msg.platform}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">{msg.message}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    sentimentColors[msg.sentiment as keyof typeof sentimentColors]
                  }`}
                >
                  {msg.sentiment.charAt(0).toUpperCase() + msg.sentiment.slice(1)}
                </span>
                <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors">
                  <MoreHorizontal size={16} className="text-slate-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reply Panel */}
      {selectedMessage && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Reply</h3>

          {selectedMessage && (
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {inboxMessages.find((m) => m.id === selectedMessage)?.message}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Your Response
                </label>
                <textarea
                  value={replies[selectedMessage] || ''}
                  onChange={(e) => setReplies((prev) => ({ ...prev, [selectedMessage]: e.target.value }))}
                  placeholder="Type your reply..."
                  className="input-base w-full h-24 resize-none"
                />
              </div>

              <button className="btn-primary w-full">Send Reply</button>
              <button className="btn-secondary w-full">Create Post from Reply</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
