'use client'

import { useState } from 'react'
import { Plus, Filter, Search, Edit, Trash2 } from 'lucide-react'
import { ContentForm } from '@/components/content/ContentForm'
import { MediaLibrary } from '@/components/content/MediaLibrary'
import { ContentIdeas } from '@/components/content/ContentIdeas'

export default function ContentPage() {
  const [activeTab, setActiveTab] = useState<'ideas' | 'drafts' | 'published' | 'media'>('ideas')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const contentItems = [
    {
      id: 1,
      title: 'Product Launch Announcement',
      status: 'draft',
      createdAt: '2024-02-20',
      platforms: ['Instagram', 'Twitter'],
      views: 0,
    },
    {
      id: 2,
      title: 'Behind the Scenes Tour',
      status: 'draft',
      createdAt: '2024-02-19',
      platforms: ['Instagram', 'TikTok'],
      views: 0,
    },
    {
      id: 3,
      title: 'Customer Testimonial',
      status: 'published',
      createdAt: '2024-02-18',
      platforms: ['Instagram', 'LinkedIn'],
      views: 1250,
    },
    {
      id: 4,
      title: 'Weekly Tips & Tricks',
      status: 'published',
      createdAt: '2024-02-17',
      platforms: ['Twitter'],
      views: 3450,
    },
  ]

  const filteredContent = contentItems.filter((item) => {
    const matchesTab = activeTab === 'media' || item.status.toLowerCase().includes(activeTab.toLowerCase()) || activeTab === 'ideas'
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  if (activeTab === 'media') {
    return <MediaLibrary onBack={() => setActiveTab('ideas')} />
  }

  if (activeTab === 'ideas') {
    return <ContentIdeas onCreatePost={() => setIsFormOpen(true)} />
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Content Hub</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Create, edit, and manage your content library</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>New Content</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-700">
        {[
          { id: 'ideas', label: 'Ideas' },
          { id: 'drafts', label: 'Drafts' },
          { id: 'published', label: 'Published' },
          { id: 'media', label: 'Media Library' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-base pl-10 w-full"
          />
        </div>
        <button className="btn-secondary flex items-center space-x-2">
          <Filter size={18} />
          <span>Filter</span>
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map((item) => (
          <div key={item.id} className="card hover:shadow-lg transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                item.status === 'published'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                  : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
              }`}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </span>
              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                  <Edit size={16} className="text-primary" />
                </button>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                  <Trash2 size={16} className="text-red-500" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {item.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{item.createdAt}</span>
                {item.views > 0 && <span>{item.views.toLocaleString()} views</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content Form Modal */}
      {isFormOpen && <ContentForm onClose={() => setIsFormOpen(false)} />}
    </div>
  )
}
