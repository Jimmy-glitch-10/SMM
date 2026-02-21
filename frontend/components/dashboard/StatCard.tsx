'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  change: string
  timeframe: string
  negative?: boolean
}

export function StatCard({ title, value, change, timeframe, negative }: StatCardProps) {
  const isNegative = negative || change.startsWith('-')

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{value}</p>
        </div>
        {isNegative ? (
          <TrendingDown className="text-red-500" size={24} />
        ) : (
          <TrendingUp className="text-green-500" size={24} />
        )}
      </div>
      <div className="mt-4 flex items-center space-x-2">
        <span className={`text-sm font-semibold ${isNegative ? 'text-red-500' : 'text-green-500'}`}>
          {change}
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{timeframe}</span>
      </div>
    </div>
  )
}
