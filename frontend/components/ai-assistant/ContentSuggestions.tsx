'use client'

import { Lightbulb, Copy, RotateCcw } from 'lucide-react'

const suggestions = [
  {
    id: 1,
    title: 'Create a Poll Post',
    description: 'Boost engagement by asking your audience a question',
    platform: 'Instagram',
    expectedEngagement: 'High',
  },
  {
    id: 2,
    title: 'Share a How-To Video',
    description: 'Educational content performs well for your audience',
    platform: 'TikTok',
    expectedEngagement: 'Very High',
  },
  {
    id: 3,
    title: 'User-Generated Content Feature',
    description: 'Repost content from your followers',
    platform: 'Instagram',
    expectedEngagement: 'High',
  },
]

export function ContentSuggestions() {
  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Lightbulb className="text-yellow-500" size={20} />
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">AI Suggestions</h3>
      </div>

      <div className="space-y-3">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-slate-900 dark:text-white">{suggestion.title}</h4>
              <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors">
                <Copy size={14} className="text-slate-400" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">
              {suggestion.description}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                {suggestion.platform}
              </span>
              <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded font-semibold">
                {suggestion.expectedEngagement}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 btn-secondary flex items-center justify-center space-x-2">
        <RotateCcw size={16} />
        <span>Refresh Suggestions</span>
      </button>
    </div>
  )
}
