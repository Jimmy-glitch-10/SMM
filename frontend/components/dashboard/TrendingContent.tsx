'use client'

import { TrendingUp, Zap } from 'lucide-react'

const trendingPosts = [
  {
    id: 1,
    title: 'New feature launch',
    engagement: 2450,
    reach: 12000,
    trend: 'up',
  },
  {
    id: 2,
    title: 'Customer testimonial',
    engagement: 1820,
    reach: 9500,
    trend: 'up',
  },
  {
    id: 3,
    title: 'Behind the scenes',
    engagement: 1250,
    reach: 7200,
    trend: 'up',
  },
]

export function TrendingContent() {
  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Zap className="text-yellow-500" size={20} />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Trending Content</h3>
      </div>
      <div className="space-y-3">
        {trendingPosts.map((post, index) => (
          <div
            key={post.id}
            className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <span className="text-lg font-bold text-slate-400 dark:text-slate-600">#{index + 1}</span>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{post.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {post.engagement.toLocaleString()} interactions
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1 text-green-500 text-sm font-semibold">
              <TrendingUp size={16} />
              <span>+12%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
