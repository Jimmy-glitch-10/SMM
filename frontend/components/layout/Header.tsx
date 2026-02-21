'use client'

import { Search, Bell, User, Settings } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-8 py-4 flex items-center justify-between">
      <div className={`flex-1 max-w-md ${isSearchFocused ? 'ring-2 ring-primary' : ''} rounded-lg`}>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search posts, brands, or channels..."
            className="input-base pl-10 w-full"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </div>
      </div>

      <div className="flex items-center space-x-4 ml-6">
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors relative">
          <Bell size={20} className="text-slate-600 dark:text-slate-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
          <Settings size={20} className="text-slate-600 dark:text-slate-400" />
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-slate-200 dark:border-slate-700">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900 dark:text-white">John Doe</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
          <img
            src="https://avatar.vercel.sh/john"
            alt="User avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>
    </header>
  )
}
