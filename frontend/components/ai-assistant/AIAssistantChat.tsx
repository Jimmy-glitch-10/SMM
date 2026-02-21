'use client'

import { useState } from 'react'
import { Send, Copy, ThumbsUp, ThumbsDown } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function AIAssistantChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        'Hello! I\'m your AI assistant. I can help you with content creation, optimization suggestions, and social media strategy. What would you like to work on today?',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I've analyzed your request: "${inputValue}". Here are some recommendations:\n\n1. Focus on visual content during peak hours (2-4 PM)\n2. Use trending hashtags related to your niche\n3. Engage with similar accounts in your industry\n4. Post 3-5 times per week for optimal reach`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="card flex flex-col h-[600px]">
      <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">AI Content Assistant</h2>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.role === 'user'
                  ? 'bg-primary text-white rounded-br-none'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-bl-none'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              {message.role === 'assistant' && (
                <div className="flex items-center space-x-2 mt-2">
                  <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors">
                    <Copy size={14} />
                  </button>
                  <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors">
                    <ThumbsUp size={14} />
                  </button>
                  <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors">
                    <ThumbsDown size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 dark:bg-slate-700 px-4 py-3 rounded-lg rounded-bl-none">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="flex items-center space-x-2 pt-4 border-t border-slate-200 dark:border-slate-700">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask for content suggestions..."
          className="input-base flex-1"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}
