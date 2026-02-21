'use client'

import { X, Zap } from 'lucide-react'
import { useState } from 'react'

interface ScheduleModalProps {
  onClose: () => void
}

export function ScheduleModal({ onClose }: ScheduleModalProps) {
  const [formData, setFormData] = useState({
    content: '',
    platforms: [] as string[],
    scheduleDate: '',
    scheduleTime: '',
    aiSuggestion: false,
  })

  const platforms = ['Instagram', 'Twitter/X', 'Facebook', 'LinkedIn', 'TikTok', 'Pinterest']

  const handlePlatformToggle = (platform: string) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Scheduling post:', formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Schedule New Post</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Post Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="What would you like to share?..."
              className="input-base w-full h-32 resize-none"
            />
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-slate-500">{formData.content.length} characters</p>
              <button
                type="button"
                className="flex items-center space-x-1 text-primary text-sm font-semibold hover:text-secondary transition-colors"
              >
                <Zap size={16} />
                <span>AI Suggestions</span>
              </button>
            </div>
          </div>

          {/* Platforms */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Select Platforms
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {platforms.map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => handlePlatformToggle(platform)}
                  className={`p-3 border rounded-lg font-medium transition-all ${
                    formData.platforms.includes(platform)
                      ? 'bg-primary text-white border-primary'
                      : 'border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:border-primary'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

          {/* Schedule */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.scheduleDate}
                onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                className="input-base w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Time
              </label>
              <input
                type="time"
                value={formData.scheduleTime}
                onChange={(e) => setFormData({ ...formData, scheduleTime: e.target.value })}
                className="input-base w-full"
              />
            </div>
          </div>

          {/* AI Optimization */}
          <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <input
              type="checkbox"
              id="aiOptimization"
              checked={formData.aiSuggestion}
              onChange={(e) => setFormData({ ...formData, aiSuggestion: e.target.checked })}
              className="w-4 h-4 rounded"
            />
            <label htmlFor="aiOptimization" className="text-sm font-medium text-slate-900 dark:text-white">
              Use AI to optimize posting time for maximum engagement
            </label>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Schedule Post
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
