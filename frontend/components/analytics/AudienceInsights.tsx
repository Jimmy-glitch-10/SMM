'use client'

import { Users, TrendingUp, MapPin, Calendar } from 'lucide-react'

const audienceStats = [
  { label: 'Total Followers', value: '124.5K', icon: Users, color: 'text-blue-500' },
  { label: 'Growth This Month', value: '+8.2K', icon: TrendingUp, color: 'text-green-500' },
]

const topLocations = [
  { location: 'United States', followers: '45.2K', percentage: 36 },
  { location: 'United Kingdom', followers: '18.5K', percentage: 15 },
  { location: 'Canada', followers: '12.3K', percentage: 10 },
  { location: 'Australia', followers: '9.8K', percentage: 8 },
  { location: 'Other', followers: '38.7K', percentage: 31 },
]

const bestDays = [
  { day: 'Monday', engagement: 2450, posts: 6 },
  { day: 'Wednesday', engagement: 3120, posts: 8 },
  { day: 'Friday', engagement: 2890, posts: 5 },
]

export function AudienceInsights() {
  return (
    <div className="space-y-6">
      {/* Audience Stats */}
      <div className="space-y-4">
        {audienceStats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card">
              <div className="flex items-center space-x-3">
                <div className={`p-2 bg-slate-100 dark:bg-slate-700 rounded-lg ${stat.color}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Top Locations */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <MapPin size={20} className="text-slate-600 dark:text-slate-400" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Top Locations</h3>
        </div>
        <div className="space-y-3">
          {topLocations.map((location) => (
            <div key={location.location}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  {location.location}
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {location.followers}
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${location.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Best Posting Days */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar size={20} className="text-slate-600 dark:text-slate-400" />
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Best Posting Days</h3>
        </div>
        <div className="space-y-3">
          {bestDays.map((day) => (
            <div key={day.day} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-slate-900 dark:text-white">{day.day}</span>
                <span className="text-sm text-slate-600 dark:text-slate-400">{day.posts} posts</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-slate-200 dark:bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(day.engagement / 3120) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {day.engagement.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
