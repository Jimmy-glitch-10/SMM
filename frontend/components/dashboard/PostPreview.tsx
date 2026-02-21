'use client'

import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react'

export function PostPreview() {
  const posts = [
    {
      id: 1,
      platform: 'Instagram',
      author: '@brandiron',
      content: 'Excited to announce our new product launch! 🚀',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=300&fit=crop',
      likes: 1230,
      comments: 45,
      shares: 120,
      timestamp: '2 hours ago',
    },
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Recent Posts</h3>
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                    {post.platform}
                  </span>
                  <span className="text-xs text-slate-500">{post.timestamp}</span>
                </div>
                <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">
                  <MoreHorizontal size={16} className="text-slate-400" />
                </button>
              </div>
              <p className="text-slate-900 dark:text-white font-medium mb-2">{post.author}</p>
              <p className="text-slate-700 dark:text-slate-300 text-sm mb-3">{post.content}</p>
              {post.image && (
                <img src={post.image} alt="Post" className="w-full h-48 object-cover rounded-lg mb-3" />
              )}
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 text-sm">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 hover:text-red-500 transition-colors">
                    <Heart size={16} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                    <MessageCircle size={16} />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
                    <Share2 size={16} />
                    <span>{post.shares}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
