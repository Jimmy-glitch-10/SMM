'use client'

import { X, Upload } from 'lucide-react'
import { useState } from 'react'

interface ContentFormProps {
  onClose: () => void
}

export function ContentForm({ onClose }: ContentFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    platforms: [] as string[],
    tags: [] as string[],
    contentType: 'post',
  })

  const platforms = ['Instagram', 'Twitter', 'Facebook', 'LinkedIn', 'TikTok', 'Pinterest']
  const contentTypes = ['Post', 'Article', 'Video', 'Carousel', 'Story', 'Reel']

  const handlePlatformToggle = (platform: string) => {
    setFormData((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform],
    }))
  }

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const input = e.currentTarget
      const tag = input.value.trim()
      if (tag && !formData.tags.includes(tag)) {
        setFormData((prev) => ({
          ...prev,
          tags: [...prev.tags, tag],
        }))
        input.value = ''
      }
    }
  }

  const handleRemoveTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Creating content:', formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-3xl p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6 sticky top-0">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Content</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Content Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter content title..."
              className="input-base w-full"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Write your content description..."
              className="input-base w-full h-32 resize-none"
            />
          </div>

          {/* Content Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Content Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {contentTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, contentType: type.toLowerCase() })}
                  className={`p-3 border rounded-lg font-medium transition-all ${
                    formData.contentType === type.toLowerCase()
                      ? 'bg-primary text-white border-primary'
                      : 'border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:border-primary'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Target Platforms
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

          {/* File Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Upload Media
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload size={32} className="mx-auto text-slate-400 mb-2" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Drag and drop your media here
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                or click to select files
              </p>
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Tags
            </label>
            <input
              type="text"
              onKeyDown={handleAddTag}
              placeholder="Add tags and press Enter..."
              className="input-base w-full mb-3"
            />
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                  >
                    <span>#{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-primary/70"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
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
            <button
              type="button"
              className="btn-secondary"
            >
              Save as Draft
            </button>
            <button type="submit" className="btn-primary">
              Create Content
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
