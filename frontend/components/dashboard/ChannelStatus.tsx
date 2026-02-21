'use client'

import { Facebook, Twitter, Instagram, Linkedin, Music } from 'lucide-react'
import { CheckCircle, AlertCircle } from 'lucide-react'

const channels = [
  {
    id: 1,
    name: 'Instagram Business',
    platform: 'instagram',
    status: 'connected',
    followers: '45.2K',
  },
  {
    id: 2,
    name: 'Twitter/X',
    platform: 'twitter',
    status: 'connected',
    followers: '12.8K',
  },
  {
    id: 3,
    name: 'Facebook Business',
    platform: 'facebook',
    status: 'pending',
    followers: '89K',
  },
  {
    id: 4,
    name: 'LinkedIn Company',
    platform: 'linkedin',
    status: 'connected',
    followers: '5.3K',
  },
]

const platformIcons = {
  instagram: <Instagram size={16} className="text-pink-500" />,
  twitter: <Twitter size={16} className="text-blue-400" />,
  facebook: <Facebook size={16} className="text-blue-600" />,
  linkedin: <Linkedin size={16} className="text-blue-700" />,
  tiktok: <Music size={16} className="text-slate-900" />,
}

export function ChannelStatus() {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Channel Status</h3>
      <div className="space-y-3">
        {channels.map((channel) => (
          <div key={channel.id} className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
                {platformIcons[channel.platform as keyof typeof platformIcons]}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{channel.name}</p>
                <p className="text-xs text-slate-500">{channel.followers}</p>
              </div>
            </div>
            {channel.status === 'connected' ? (
              <CheckCircle size={16} className="text-green-500" />
            ) : (
              <AlertCircle size={16} className="text-yellow-500" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
