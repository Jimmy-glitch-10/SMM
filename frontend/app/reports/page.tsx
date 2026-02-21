'use client'

import { Download, Mail, Share2, Plus, Trash2 } from 'lucide-react'

const reports = [
  {
    id: 1,
    name: 'Monthly Performance Report',
    frequency: 'Monthly',
    lastGenerated: '2024-02-01',
    nextSchedule: '2024-03-01',
    recipients: ['john@example.com'],
    format: 'PDF',
  },
  {
    id: 2,
    name: 'Weekly Social Media Summary',
    frequency: 'Weekly',
    lastGenerated: '2024-02-20',
    nextSchedule: '2024-02-27',
    recipients: ['john@example.com', 'team@example.com'],
    format: 'PDF',
  },
  {
    id: 3,
    name: 'Quarterly Analytics Deep Dive',
    frequency: 'Quarterly',
    lastGenerated: '2024-01-15',
    nextSchedule: '2024-04-15',
    recipients: ['stakeholders@example.com'],
    format: 'PDF',
  },
]

export default function ReportsPage() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reports</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Schedule, generate, and manage automated reports
          </p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus size={20} />
          <span>New Report</span>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card flex items-center space-x-4 cursor-pointer hover:shadow-lg transition-shadow">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <Download className="text-blue-600 dark:text-blue-400" size={24} />
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Generate Now</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Create instant report</p>
          </div>
        </div>

        <div className="card flex items-center space-x-4 cursor-pointer hover:shadow-lg transition-shadow">
          <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
            <Mail className="text-green-600 dark:text-green-400" size={24} />
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Email Reports</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Schedule emails</p>
          </div>
        </div>

        <div className="card flex items-center space-x-4 cursor-pointer hover:shadow-lg transition-shadow">
          <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
            <Share2 className="text-purple-600 dark:text-purple-400" size={24} />
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">Share Dashboard</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Shareable links</p>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Scheduled Reports</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Report Name
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Frequency
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Recipients
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Last Generated
                </th>
                <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Next Schedule
                </th>
                <th className="text-right py-3 px-4 font-semibold text-slate-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.id}
                  className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50"
                >
                  <td className="py-4 px-4 font-medium text-slate-900 dark:text-white">
                    {report.name}
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-sm">
                      {report.frequency}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {report.recipients.length} recipients
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {report.lastGenerated}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {report.nextSchedule}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-primary text-sm font-semibold hover:text-secondary">
                        Edit
                      </button>
                      <button className="text-red-500 text-sm font-semibold hover:text-red-600">
                        <Trash2 size={16} />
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
