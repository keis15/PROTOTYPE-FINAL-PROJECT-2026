import React, { useState } from 'react'
import { Download, Filter } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { auditLog, auditActionTypes } from '../../data/auditLog'

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })
}

export function Audit() {
  const [actionFilter, setActionFilter] = useState('All')
  const [userFilter, setUserFilter] = useState('')

  const filtered = auditLog.filter((entry) => {
    const matchAction = actionFilter === 'All' || entry.action === actionFilter
    const matchUser = !userFilter || entry.user.toLowerCase().includes(userFilter.toLowerCase())
    return matchAction && matchUser
  })

  return (
    <DashboardLayout
      title="Audit log"
      subtitle="Chronological record of system activities"
      headerAction={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rapid-border"
        >
          <Download className="h-4 w-4" />
          Export audit trail
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-rapid-border bg-rapid-card p-4">
          <Filter className="h-5 w-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-400">Filters:</span>
          <input
            type="text"
            placeholder="Filter by user..."
            value={userFilter}
            onChange={(e) => setUserFilter(e.target.value)}
            className="rounded-lg border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
          />
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="rounded-lg border border-rapid-border bg-rapid-dark px-3 py-1.5 text-sm text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
          >
            {auditActionTypes.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border border-rapid-border bg-rapid-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-rapid-border bg-rapid-dark/50">
                  <th className="px-4 py-3 text-left font-medium text-gray-400">Time</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-400">User</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-400">Action</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-400">Resource</th>
                  <th className="px-4 py-3 text-left font-medium text-gray-400">Details</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr key={entry.id} className="border-b border-rapid-border last:border-0 hover:bg-white/5">
                    <td className="whitespace-nowrap px-4 py-3 text-gray-400">{formatDate(entry.timestamp)}</td>
                    <td className="px-4 py-3 text-white">{entry.user}</td>
                    <td className="px-4 py-3 text-rapid-red">{entry.action}</td>
                    <td className="px-4 py-3 text-gray-300">{entry.resource}</td>
                    <td className="px-4 py-3 text-gray-400">{entry.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-xs text-gray-500">Retention: 90 days. Export available for compliance documentation.</p>
      </div>
    </DashboardLayout>
  )
}
