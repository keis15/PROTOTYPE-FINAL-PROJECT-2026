import React, { useState } from 'react'
import { Search, MapPin, Phone, Radio } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { responders, responderStats } from '../../data/responders'

const statusStyles = {
  'ON DUTY': 'bg-rapid-red text-white',
  AVAILABLE: 'bg-emerald-600 text-white',
  'OFF DUTY': 'bg-gray-600 text-white',
}

export function Responders() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filtered = responders.filter((r) => {
    const matchSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.role.toLowerCase().includes(search.toLowerCase()) ||
      r.station.toLowerCase().includes(search.toLowerCase())
    const matchFilter =
      filter === 'All' ||
      (filter === 'On Duty' && r.status === 'ON DUTY') ||
      (filter === 'Available' && r.status === 'AVAILABLE') ||
      (filter === 'Off Duty' && r.status === 'OFF DUTY')
    return matchSearch && matchFilter
  })

  return (
    <DashboardLayout
      title="Responders"
      subtitle="Manage and monitor field responders"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <span className="text-2xl">👥</span>
              <span className="text-sm">Total Responders</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">{responderStats.total}</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Radio className="h-5 w-5 text-rapid-red" />
              <span className="text-sm">On Duty</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">{responderStats.onDuty}</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-xs">✓</span>
              <span className="text-sm">Available</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">{responderStats.available}</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <span className="text-xl">⚠</span>
              <span className="text-sm">On Incidents</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">{responderStats.onIncidents}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <input
              type="search"
              placeholder="Search responders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-rapid-border bg-rapid-card py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-rapid-border bg-rapid-card px-3 py-2 text-xs text-gray-400">
              Workload: <span className="font-medium text-emerald-400">Balanced</span>
            </span>
            <button type="button" className="rounded-lg border border-rapid-border bg-rapid-card px-3 py-2 text-sm text-gray-400 hover:bg-rapid-border hover:text-white">
              Shift schedule
            </button>
          </div>
          <div className="flex gap-2">
            {['All', 'On Duty', 'Available', 'Off Duty'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  filter === tab ? 'bg-rapid-red text-white' : 'bg-rapid-card text-gray-400 hover:bg-rapid-border'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((r) => (
            <div
              key={r.id}
              className="relative rounded-xl border border-rapid-border bg-rapid-card p-4 transition-all hover:border-rapid-red/30"
            >
              <span className={`absolute right-3 top-3 rounded px-2 py-0.5 text-xs font-medium ${statusStyles[r.status] || 'bg-gray-600'}`}>
                {r.status}
              </span>
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rapid-border text-sm font-medium text-white">
                  {r.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{r.name}</p>
                  <p className="text-sm text-gray-400">{r.role}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {r.station}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5" />
                      {r.phone}
                    </span>
                  </div>
                  {r.activeIncident && (
                    <p className="mt-1 text-sm font-medium text-rapid-red">
                      Active: {r.activeIncident}
                    </p>
                  )}
                  <div className="mt-2 flex gap-2">
                    <button type="button" className="rounded border border-rapid-border px-2 py-1 text-xs text-gray-400 hover:bg-rapid-border hover:text-white">
                      Accept task
                    </button>
                    <button type="button" className="rounded border border-rapid-border px-2 py-1 text-xs text-gray-400 hover:bg-rapid-border hover:text-red-400">
                      Reject task
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
