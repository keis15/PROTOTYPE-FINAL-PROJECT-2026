import React from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, MapPin, Clock, CheckCircle } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { incidents } from '../../data/incidents'
import { severityColors, statusColors } from '../../data/constants'

const myAssignments = incidents.filter((_, i) => i < 3)

export function ResponderDashboard() {
  return (
    <DashboardLayout
      title="Responder Dashboard"
      subtitle="Your assignments and quick actions"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <AlertTriangle className="h-5 w-5 text-rapid-red" />
              <span className="text-sm">Active</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">2</p>
            <p className="text-xs text-gray-500">incidents</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Clock className="h-5 w-5" />
              <span className="text-sm">Avg response</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">6.2 min</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              <span className="text-sm">Resolved today</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">5</p>
          </div>
        </div>

        <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
          <h2 className="text-lg font-semibold text-white">My assignments</h2>
          <p className="text-sm text-gray-400">Incidents assigned to you</p>
          <div className="mt-4 space-y-2">
            {myAssignments.map((inc) => (
              <div
                key={inc.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rapid-border bg-rapid-dark/50 p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-400">{inc.id}</span>
                  <span className={`rounded px-2 py-0.5 text-xs ${severityColors[inc.severity]}`}>{inc.severity}</span>
                  <span className="text-white">{inc.type} — {inc.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded px-2 py-0.5 text-xs ${statusColors[inc.status]}`}>{inc.status}</span>
                  <Link
                    to="/map"
                    className="inline-flex items-center gap-1 rounded bg-rapid-red/20 px-2 py-1 text-xs text-rapid-red hover:bg-rapid-red/30"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Map
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
          <h2 className="text-lg font-semibold text-white">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/map"
              className="inline-flex items-center gap-2 rounded-lg bg-rapid-red px-4 py-2 text-sm font-medium text-white hover:bg-rapid-red-hover"
            >
              <MapPin className="h-4 w-4" />
              View map
            </Link>
            <Link
              to="/incidents"
              className="inline-flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-4 py-2 text-sm font-medium text-white hover:bg-rapid-border"
            >
              <AlertTriangle className="h-4 w-4" />
              All incidents
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
