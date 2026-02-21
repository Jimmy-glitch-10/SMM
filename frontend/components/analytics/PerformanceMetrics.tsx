'use client'

import { Eye, Heart, MessageCircle, Share2 } from 'lucide-react'

const metrics = [
  {
    label: 'Total Impressions',
    value: '892.5K',
    icon: Eye,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100 dark:bg-blue-900',
    change: '+12%',
  },
  {
    label: 'Total Likes',
    value: '45.2K',
    icon: Heart,
    color: 'text-red-500',
    bgColor: 'bg-red-100 dark:bg-red-900',
    change: '+8%',
  },
  {
    label: 'Total Comments',
    value: '8.4K',
    icon: MessageCircle,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100 dark:bg-purple-900',
    change: '+15%',
  },
  {
    label: 'Total Shares',
    value: '2.1K',
    icon: Share2,
    color: 'text-green-500',
    bgColor: 'bg-green-100 dark:bg-green-900',
    change: '+5%',
  },
]

const topPosts = [
  {
    id: 1,
    title: 'Product Launch Announcement',
    platform: 'Instagram',
    engagement: 3450,
    impressions: 24500,
  },
  {
    id: 2,
    title: 'Customer Testimonial',
    platform: 'LinkedIn',
    engagement: 2180,
    impressions: 18900,
  },
  {
    id: 3,
    title: 'Behind the Scenes',
    platform: 'Instagram',
    engagement: 1920,
    impressions: 15400,
  },
]

export function PerformanceMetrics() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.label} className="card">
              <div className={`${metric.bgColor} ${metric.color} p-3 rounded-lg w-fit mb-3`}>
                <Icon size={24} />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{metric.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{metric.value}</p>
              <p className="text-xs text-green-500 font-semibold mt-2">{metric.change} from last week</p>
            </div>
          )
        })}
      </div>

      {/* Top Performing Posts */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Top Performing Posts</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Post Title
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Platform
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Impressions
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Engagement
                </th>
              </tr>
            </thead>
            <tbody>
              {topPosts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                >
                  <td className="py-4 px-4">
                    <p className="font-medium text-slate-900 dark:text-white">{post.title}</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-sm">
                      {post.platform}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right text-slate-900 dark:text-white font-semibold">
                    {post.impressions.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-right text-green-500 font-semibold">
                    {post.engagement.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
