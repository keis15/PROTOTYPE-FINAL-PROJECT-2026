import React from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Bell, FileText, Clock, Heart } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { incidents } from '../../data/incidents'
import { notifications } from '../../data/notifications'

const statusStyles = { 'In Progress': 'text-amber-500', Resolved: 'text-emerald-500', Closed: 'text-gray-400' }

export function Portal() {
  const myReports = incidents.slice(0, 3)
  const recentAlerts = notifications.slice(0, 3)

  return (
    <DashboardLayout
      title="Community Portal"
      subtitle="Report emergencies, donate, and track your submissions"
      unreadNotifications={notifications.filter((n) => n.unread).length}
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            to="/report"
            className="group flex flex-col rounded-xl border border-rapid-border bg-rapid-card p-6 transition-all hover:border-rapid-red/50"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rapid-red/20 text-rapid-red group-hover:bg-rapid-red/30">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-semibold text-white">Report Emergency</h3>
            <p className="mt-1 text-sm text-gray-400">Submit a new incident report</p>
          </Link>
          <Link
            to="/donate"
            state={{ from: '/portal' }}
            className="group flex flex-col rounded-xl border border-rapid-border bg-rapid-card p-6 transition-all hover:border-emerald-500/50"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/30">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-semibold text-white">Donate</h3>
            <p className="mt-1 text-sm text-gray-400">Support RapidAid with a financial or equipment donation</p>
          </Link>
          <Link
            to="/notifications"
            className="group flex flex-col rounded-xl border border-rapid-border bg-rapid-card p-6 transition-all hover:border-blue-500/50"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400 group-hover:bg-blue-500/30">
              <Bell className="h-6 w-6" />
            </div>
            <h3 className="mt-3 font-semibold text-white">Notifications</h3>
            <p className="mt-1 text-sm text-gray-400">View alerts and updates</p>
          </Link>
          <div className="flex flex-col rounded-xl border border-rapid-border bg-rapid-card p-6 sm:col-span-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rapid-red/20 text-rapid-red">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-white">My Reports</h3>
                <p className="text-sm text-gray-400">{myReports.length} total submissions</p>
              </div>
            </div>
            <Link
              to="/report"
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-rapid-border px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rapid-border sm:mt-0"
            >
              New report
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">My Reports</h2>
          <div className="mt-4 space-y-2">
            {myReports.map((r) => (
              <div
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rapid-border bg-rapid-card p-4 transition-colors hover:bg-rapid-border/30"
              >
                <div>
                  <p className="text-sm text-gray-500">{r.id}</p>
                  <p className="font-medium text-white">
                    {r.type} — {r.location}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    {r.id === 'RA-2024-0891' ? '2 hrs ago' : r.id === 'RA-2024-0875' ? '3 days ago' : '1 week ago'}
                  </span>
                  <span className={`font-medium ${statusStyles[r.status] || 'text-gray-400'}`}>
                    {r.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">Recent Alerts</h2>
          <div className="mt-4 space-y-2">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex gap-3 rounded-xl border border-rapid-border bg-rapid-card p-4 transition-colors hover:bg-rapid-border/30"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rapid-red/20 text-rapid-red">
                  <Bell className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-white">{alert.title}</p>
                  <p className="mt-0.5 text-sm text-gray-400 line-clamp-2">{alert.description}</p>
                  <p className="mt-1 text-xs text-gray-500">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
