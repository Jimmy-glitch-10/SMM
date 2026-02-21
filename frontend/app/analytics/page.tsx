import { AnalyticsDashboard } from '@/components/analytics/AnalyticsDashboard'
import { PerformanceMetrics } from '@/components/analytics/PerformanceMetrics'
import { AudienceInsights } from '@/components/analytics/AudienceInsights'

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Comprehensive insights and performance metrics for your social media
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <AnalyticsDashboard />
          <PerformanceMetrics />
        </div>
        <AudienceInsights />
      </div>
    </div>
  )
}
