'use client'

import { Zap, Plus, ThumbsUp, MessageCircle, Share2, Trash2 } from 'lucide-react'

interface ContentIdeasProps {
  onCreatePost: () => void
}

const contentIdeas = [
  {
    id: 1,
    idea: 'Share customer success story with metrics',
    category: 'Testimonial',
    platform: 'LinkedIn',
    engagement: 'High',
    createdAt: '2 days ago',
  },
  {
    id: 2,
    idea: 'Behind the scenes team meeting footage',
    category: 'Culture',
    platform: 'Instagram',
    engagement: 'Medium',
    createdAt: '1 day ago',
  },
  {
    id: 3,
    idea: 'Quick tips for using our product',
    category: 'Educational',
    platform: 'Twitter',
    engagement: 'High',
    createdAt: '5 hours ago',
  },
  {
    id: 4,
    idea: 'Industry trend discussion and commentary',
    category: 'Commentary',
    platform: 'LinkedIn',
    engagement: 'Very High',
    createdAt: '2 hours ago',
  },
  {
    id: 5,
    idea: 'User-generated content highlight',
    category: 'UGC',
    platform: 'Instagram',
    engagement: 'High',
    createdAt: '1 hour ago',
  },
]

export function ContentIdeas({ onCreatePost }: ContentIdeasProps) {
  const engagementColor = (level: string) => {
    switch (level) {
      case 'Very High':
        return 'text-red-500 bg-red-100 dark:bg-red-900 dark:text-red-300'
      case 'High':
        return 'text-green-500 bg-green-100 dark:bg-green-900 dark:text-green-300'
      case 'Medium':
        return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300'
      default:
        return 'text-slate-500 bg-slate-100 dark:bg-slate-700 dark:text-slate-300'
    }
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Zap className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Content Ideas</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">AI-generated content ideas tailored to your brand</p>
            </div>
          </div>
        </div>
        <button
          onClick={onCreatePost}
          className="btn-primary flex items-center space-x-2 h-fit"
        >
          <Plus size={20} />
          <span>Create from Idea</span>
        </button>
      </div>

      <div className="grid gap-4">
        {contentIdeas.map((idea) => (
          <div
            key={idea.id}
            className="card hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <p className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {idea.idea}
                </p>
                <div className="flex items-center space-x-3">
                  <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded">
                    {idea.category}
                  </span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                    {idea.platform}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${engagementColor(idea.engagement)}`}>
                    {idea.engagement} Potential
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={onCreatePost}
                  className="p-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                  title="Create post from idea"
                >
                  <Plus size={18} />
                </button>
                <button
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  title="Delete idea"
                >
                  <Trash2 size={18} className="text-red-500" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500">
              <span>{idea.createdAt}</span>
              <div className="flex items-center space-x-4">
                <button className="hover:text-blue-500 transition-colors flex items-center space-x-1">
                  <ThumbsUp size={16} />
                  <span>Like</span>
                </button>
                <button className="hover:text-primary transition-colors flex items-center space-x-1">
                  <MessageCircle size={16} />
                  <span>Comment</span>
                </button>
                <button className="hover:text-green-500 transition-colors flex items-center space-x-1">
                  <Share2 size={16} />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
