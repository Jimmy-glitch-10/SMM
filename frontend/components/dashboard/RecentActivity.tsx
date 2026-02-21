'use client'

import { Calendar, MessageSquare, ThumbsUp, Share2 } from 'lucide-react'

const activities = [
  { id: 1, type: 'post', title: 'New Instagram post', time: '2 hours ago', icon: 'img' },
  { id: 2, type: 'comment', title: '5 new comments', time: '3 hours ago', icon: 'msg' },
  { id: 3, type: 'engagement', title: '120 new likes', time: '5 hours ago', icon: 'like' },
  { id: 4, type: 'scheduled', title: 'Post scheduled for tomorrow', time: '1 day ago', icon: 'cal' },
]

const iconMap = {
  img: <Calendar size={16} className="text-blue-500" />,
  msg: <MessageSquare size={16} className="text-purple-500" />,
  like: <ThumbsUp size={16} className="text-red-500" />,
  cal: <Calendar size={16} className="text-green-500" />,
}

export function RecentActivity() {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Recent Activity</h3>
      <div className="space-y-3">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center space-x-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors cursor-pointer"
          >
            <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
              {iconMap[activity.icon as keyof typeof iconMap]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                {activity.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
