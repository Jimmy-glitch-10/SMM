import { StatCard } from '@/components/dashboard/StatCard'
import { PostPreview } from '@/components/dashboard/PostPreview'
import { EngagementChart } from '@/components/dashboard/EngagementChart'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { ChannelStatus } from '@/components/dashboard/ChannelStatus'
import { TrendingContent } from '@/components/dashboard/TrendingContent'

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Welcome back! Here's your social media performance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Posts" value="1,234" change="+12%" timeframe="vs last month" />
        <StatCard title="Total Engagement" value="24.5K" change="+8%" timeframe="vs last month" />
        <StatCard title="Followers" value="45.2K" change="+18%" timeframe="vs last month" />
        <StatCard title="Reach" value="892K" change="-3%" timeframe="vs last month" negative />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <EngagementChart />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ChannelStatus />
            <TrendingContent />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <RecentActivity />
          <div className="card">
            <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Quick Actions</h3>
            <div className="space-y-3">
              <button className="btn-primary w-full">New Post</button>
              <button className="btn-secondary w-full">Bulk Upload</button>
              <button className="btn-secondary w-full">Schedule Posts</button>
              <button className="btn-secondary w-full">AI Assistant</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
