'use client'

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const platformData = [
  { name: 'Instagram', value: 45, interactions: 2400 },
  { name: 'Twitter', value: 25, interactions: 1200 },
  { name: 'LinkedIn', value: 20, interactions: 800 },
  { name: 'Facebook', value: 10, interactions: 400 },
]

const COLORS = ['#2563eb', '#7c3aed', '#10b981', '#f59e0b']

const contentTypeData = [
  { name: 'Video', value: 34 },
  { name: 'Image', value: 28 },
  { name: 'Carousel', value: 22 },
  { name: 'Text', value: 16 },
]

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Platform Performance */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">Platform Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={platformData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="interactions" fill="#2563eb" name="Interactions" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Content Performance */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">Content Type Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={contentTypeData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}%`}
              outerRadius={100}
              fill="#2563eb"
              dataKey="value"
            >
              {contentTypeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
