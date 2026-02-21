'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Calendar,
  Zap,
  BarChart3,
  MessageSquare,
  BookOpen,
  Settings,
  LogOut,
  Menu,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/content', label: 'Content Hub', icon: BookOpen },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Zap },
  { href: '/inbox', label: 'Smart Inbox', icon: MessageSquare },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      <aside className={`${isOpen ? 'w-64' : 'w-20'} bg-dark text-white transition-all duration-300 flex flex-col border-r border-slate-700`}>
        <div className="p-6 flex items-center justify-between">
          {isOpen && <h1 className="text-xl font-bold">SocialMind</h1>}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 px-3">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon size={20} className="flex-shrink-0" />
                {isOpen && <span className="font-medium">{label}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="p-3 border-t border-slate-700">
          <button className="flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 w-full transition-colors">
            <LogOut size={20} className="flex-shrink-0" />
            {isOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
