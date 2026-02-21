'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Clock, Share2, Zap } from 'lucide-react'
import { CalendarGrid } from '@/components/calendar/CalendarGrid'
import { ScheduleModal } from '@/components/calendar/ScheduleModal'
import { PostsList } from '@/components/calendar/PostsList'

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 1, 1))
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)
  const [selectedPosts, setSelectedPosts] = useState([])

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Content Calendar</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Plan and schedule posts across all platforms</p>
        </div>
        <button
          onClick={() => setIsScheduleModalOpen(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Schedule Post</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={goToPreviousMonth}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={goToNextMonth}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <CalendarGrid currentDate={currentDate} />
          </div>
        </div>

        {/* Sidebar - Stats and Quick Actions */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">This Month</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Posts Scheduled</span>
                <span className="text-2xl font-bold text-primary">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Posts Published</span>
                <span className="text-2xl font-bold text-green-500">18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">Engagement</span>
                <span className="text-2xl font-bold text-blue-500">4.2K</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Quick Actions</h3>
            <div className="space-y-3">
              <button className="flex items-center space-x-2 w-full p-3 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                <Clock size={18} className="text-primary" />
                <span className="text-sm font-medium text-slate-900 dark:text-white">Best Time to Post</span>
              </button>
              <button className="flex items-center space-x-2 w-full p-3 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                <Zap size={18} className="text-yellow-500" />
                <span className="text-sm font-medium text-slate-900 dark:text-white">AI Suggestions</span>
              </button>
              <button className="flex items-center space-x-2 w-full p-3 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                <Share2 size={18} className="text-blue-500" />
                <span className="text-sm font-medium text-slate-900 dark:text-white">Bulk Schedule</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Posts */}
      <PostsList />

      {/* Schedule Modal */}
      {isScheduleModalOpen && (
        <ScheduleModal onClose={() => setIsScheduleModalOpen(false)} />
      )}
    </div>
  )
}
