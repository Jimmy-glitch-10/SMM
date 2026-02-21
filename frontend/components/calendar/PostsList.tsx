'use client'

import { Calendar, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const upcomingPosts = [
  {
    id: 1,
    title: 'New feature announcement',
    platforms: ['twitter', 'linkedin'],
    date: '2024-02-25',
    time: '10:00 AM',
    status: 'scheduled',
  },
  {
    id: 2,
    title: 'Customer success story',
    platforms: ['instagram', 'facebook'],
    date: '2024-02-26',
    time: '2:00 PM',
    status: 'scheduled',
  },
  {
    id: 3,
    title: 'Weekly team update',
    platforms: ['twitter'],
    date: '2024-02-27',
    time: '9:00 AM',
    status: 'draft',
  },
]

const platformIcons = {
  twitter: Twitter,
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
}

export function PostsList() {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Upcoming Posts</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Post</th>
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Platforms</th>
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Schedule</th>
              <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">Status</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-900 dark:text-white">Actions</th>
            </tr>
          </thead>
          <tbody>
            {upcomingPosts.map((post) => (
              <tr
                key={post.id}
                className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <td className="py-4 px-4">
                  <p className="font-medium text-slate-900 dark:text-white">{post.title}</p>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    {post.platforms.map((platform) => {
                      const Icon = platformIcons[platform as keyof typeof platformIcons]
                      return (
                        <div key={platform} className="p-1 bg-slate-100 dark:bg-slate-700 rounded">
                          <Icon size={16} className="text-slate-600 dark:text-slate-300" />
                        </div>
                      )
                    })}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                    <Clock size={16} className="ml-2" />
                    <span>{post.time}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      post.status === 'scheduled'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}
                  >
                    {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <button className="text-primary text-sm font-semibold hover:text-secondary transition-colors">
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
