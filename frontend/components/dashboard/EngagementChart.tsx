'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { date: 'Mon', engagement: 4000, reach: 2400, followers: 2400 },
  { date: 'Tue', engagement: 3000, reach: 1398, followers: 2210 },
  { date: 'Wed', engagement: 2000, reach: 9800, followers: 2290 },
  { date: 'Thu', engagement: 2780, reach: 3908, followers: 2000 },
  { date: 'Fri', engagement: 1890, reach: 4800, followers: 2181 },
  { date: 'Sat', engagement: 2390, reach: 3800, followers: 2500 },
  { date: 'Sun', engagement: 3490, reach: 4300, followers: 2100 },
]

export function EngagementChart() {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">Engagement Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #475569',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="engagement"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ fill: '#2563eb', r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="reach"
            stroke="#7c3aed"
            strokeWidth={2}
            dot={{ fill: '#7c3aed', r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="followers"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: '#10b981', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
