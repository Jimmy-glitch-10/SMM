'use client'

import { useState } from 'react'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MOCK_POSTS: Record<string, Array<{ id: number; title: string; platform: string }>> = {
  '2024-02-05': [
    { id: 1, title: 'Weekly blog post', platform: 'Twitter' },
    { id: 2, title: 'Product announcement', platform: 'Instagram' },
  ],
  '2024-02-10': [
    { id: 3, title: 'Customer spotlight', platform: 'LinkedIn' },
  ],
  '2024-02-15': [
    { id: 4, title: 'Team update', platform: 'Facebook' },
  ],
  '2024-02-20': [
    { id: 5, title: 'New feature release', platform: 'Twitter' },
    { id: 6, title: 'Behind the scenes', platform: 'Instagram' },
  ],
}

interface CalendarGridProps {
  currentDate: Date
}

export function CalendarGrid({ currentDate }: CalendarGridProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
  const daysInMonth = lastDayOfMonth.getDate()
  const startingDayOfWeek = firstDayOfMonth.getDay()

  const days = []

  // Empty cells for days before month starts
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  const getDateKey = (day: number) => {
    const month = String(currentDate.getMonth() + 1).padStart(2, '0')
    const dateStr = String(day).padStart(2, '0')
    return `${currentDate.getFullYear()}-${month}-${dateStr}`
  }

  return (
    <div>
      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {DAYS.map((day) => (
          <div key={day} className="text-center font-semibold text-slate-600 dark:text-slate-400 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const dateKey = day ? getDateKey(day) : null
          const posts = dateKey ? MOCK_POSTS[dateKey] || [] : []
          const isSelected = selectedDate === dateKey

          return (
            <div
              key={index}
              onClick={() => day && setSelectedDate(dateKey)}
              className={`min-h-24 p-2 border rounded-lg cursor-pointer transition-colors ${
                day
                  ? isSelected
                    ? 'bg-primary/10 border-primary'
                    : 'border-slate-200 dark:border-slate-700 hover:border-primary'
                  : 'bg-slate-50 dark:bg-slate-900 border-transparent'
              }`}
            >
              {day && (
                <>
                  <p className={`text-sm font-semibold mb-1 ${
                    isSelected ? 'text-primary' : 'text-slate-900 dark:text-white'
                  }`}>
                    {day}
                  </p>
                  <div className="space-y-1">
                    {posts.slice(0, 2).map((post) => (
                      <div
                        key={post.id}
                        className="text-xs bg-primary/20 text-primary px-2 py-1 rounded truncate"
                      >
                        {post.platform}
                      </div>
                    ))}
                    {posts.length > 2 && (
                      <div className="text-xs text-slate-500 px-2">+{posts.length - 2} more</div>
                    )}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
