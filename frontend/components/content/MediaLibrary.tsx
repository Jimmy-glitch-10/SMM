'use client'

import { ChevronLeft, Trash2, Download } from 'lucide-react'
import { useState } from 'react'

interface MediaLibraryProps {
  onBack: () => void
}

const mockMediaFiles = [
  { id: 1, name: 'product-photo-1.jpg', size: '2.4 MB', type: 'image', uploadedAt: '2024-02-20' },
  { id: 2, name: 'promotional-video.mp4', size: '128 MB', type: 'video', uploadedAt: '2024-02-19' },
  { id: 3, name: 'brand-logo.png', size: '0.8 MB', type: 'image', uploadedAt: '2024-02-18' },
  { id: 4, name: 'customer-testimonial.mov', size: '64 MB', type: 'video', uploadedAt: '2024-02-17' },
  { id: 5, name: 'team-photo.jpg', size: '3.2 MB', type: 'image', uploadedAt: '2024-02-16' },
  { id: 6, name: 'product-demo.mp4', size: '85 MB', type: 'video', uploadedAt: '2024-02-15' },
]

export function MediaLibrary({ onBack }: MediaLibraryProps) {
  const [selectedItems, setSelectedItems] = useState<number[]>([])

  const toggleItemSelection = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Media Library</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Manage and organize your uploaded media files</p>
        </div>
      </div>

      <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer">
        <p className="text-lg font-medium text-slate-900 dark:text-white mb-2">
          Upload New Media
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Drag and drop files here or click to select
        </p>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            All Files ({mockMediaFiles.length})
          </h3>
          {selectedItems.length > 0 && (
            <div className="flex items-center space-x-3">
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {selectedItems.length} selected
              </span>
              <button className="text-red-500 font-semibold text-sm hover:text-red-600">
                Delete Selected
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedItems(mockMediaFiles.map((f) => f.id))
                      } else {
                        setSelectedItems([])
                      }
                    }}
                    className="w-4 h-4"
                  />
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Name
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Type
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Size
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Uploaded
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {mockMediaFiles.map((file) => (
                <tr
                  key={file.id}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(file.id)}
                      onChange={() => toggleItemSelection(file.id)}
                      className="w-4 h-4"
                    />
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-medium text-slate-900 dark:text-white">{file.name}</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-sm font-medium text-slate-600 dark:text-slate-300">
                      {file.type}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{file.size}</td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{file.uploadedAt}</td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors">
                        <Download size={16} className="text-blue-500" />
                      </button>
                      <button className="p-2 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors">
                        <Trash2 size={16} className="text-red-500" />
                      </button>
                    </div>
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
