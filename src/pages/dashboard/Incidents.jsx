import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, AlertTriangle, X, UserPlus } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { incidents } from '../../data/incidents'
import { responders } from '../../data/responders'
import { severityColors, statusColors, STATUSES, SEVERITIES } from '../../data/constants'
import { useAuth } from '../../context/AuthContext'
import { useAssignments } from '../../context/AssignmentsContext'
import { ROLES } from '../../data/constants'

const availableResponders = responders.filter((r) => r.status === 'AVAILABLE' || r.status === 'ON DUTY')

export function Incidents() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [severityFilter, setSeverityFilter] = useState('All Severities')
  const [selectedId, setSelectedId] = useState(null)
  const [assignResponderId, setAssignResponderId] = useState('')
  const { role } = useAuth()
  const { assign, getAssignedResponderId } = useAssignments()
  const isCoordinator = role === ROLES.COORDINATOR || role === ROLES.ADMINISTRATOR

  const filtered = incidents.filter((inc) => {
    const matchSearch =
      inc.id.toLowerCase().includes(search.toLowerCase()) ||
      inc.type.toLowerCase().includes(search.toLowerCase()) ||
      inc.location.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All Statuses' || inc.status === statusFilter
    const matchSeverity = severityFilter === 'All Severities' || inc.severity === severityFilter
    return matchSearch && matchStatus && matchSeverity
  })

  const selected = selectedId ? incidents.find((inc) => inc.id === selectedId) : null
  const assignedResponderId = selected ? getAssignedResponderId(selected.id) : null
  const assignedResponder = assignedResponderId ? responders.find((r) => r.id === assignedResponderId) : null

  const handleAssign = () => {
    if (selected && assignResponderId) {
      assign(selected.id, assignResponderId)
      setAssignResponderId('')
    }
  }

  return (
    <DashboardLayout
      title="Incidents"
      subtitle={`${incidents.length} total incidents`}
      headerAction={
        <Link
          to="/report"
          className="inline-flex items-center gap-2 rounded-lg bg-rapid-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rapid-red-hover"
        >
          <AlertTriangle className="h-4 w-4" />
          New Incident
        </Link>
      }
    >
      <div className="flex gap-4">
        <div className={`flex-1 space-y-4 ${selected ? 'lg:max-w-[60%]' : ''}`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <input
                type="search"
                placeholder="Search incidents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-rapid-border bg-rapid-card py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-rapid-border bg-rapid-card px-3 py-2 text-sm text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              >
                <option value="All Statuses">All statuses</option>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="rounded-lg border border-rapid-border bg-rapid-card px-3 py-2 text-sm text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              >
                <option value="All Severities">All severities</option>
                {SEVERITIES.map((sev) => (
                  <option key={sev} value={sev}>
                    {sev}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((inc) => (
              <div
                key={inc.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedId(inc.id)}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId(inc.id)}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-4 transition-all cursor-pointer ${
                  selectedId === inc.id ? 'border-rapid-red bg-rapid-red/10' : 'border-rapid-border bg-rapid-card hover:border-rapid-red/30'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-gray-400">{inc.id}</span>
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${severityColors[inc.severity] || 'bg-gray-600'}`}>
                    {inc.severity}
                  </span>
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${statusColors[inc.status] || 'bg-gray-600'}`}>
                    {inc.status}
                  </span>
                  <span className="text-white">
                    {inc.type} — {inc.location}
                  </span>
                  <span className="text-sm text-gray-500">{inc.date}</span>
                  <span className="text-sm text-gray-400">{inc.responders} responders</span>
                  {isCoordinator && (
                    <span
                      className="rounded bg-rapid-red/20 px-2 py-0.5 text-xs font-medium text-rapid-red"
                      onClick={(e) => { e.stopPropagation(); setSelectedId(inc.id); }}
                    >
                      Assign
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {selected && (
          <div className="w-full rounded-xl border border-rapid-border bg-rapid-card p-4 lg:w-[380px] lg:min-w-[340px]">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-white">Incident details</h3>
              <div className="flex items-center gap-2">
                <span className="rounded bg-gray-600/50 px-2 py-0.5 text-xs text-gray-300">Active</span>
                <button
                  type="button"
                  className="rounded border border-rapid-border px-2 py-1 text-xs text-gray-300 hover:bg-rapid-border"
                >
                  Edit incident
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded p-1 text-gray-400 hover:bg-rapid-border hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <p><span className="text-gray-500">ID:</span> <span className="text-white">{selected.id}</span></p>
              <p><span className="text-gray-500">Type:</span> <span className="text-white">{selected.type}</span></p>
              <p><span className="text-gray-500">Location:</span> <span className="text-white">{selected.location}</span></p>
              <p>
                <span className="text-gray-500">Severity:</span>{' '}
                <span className={`rounded px-1.5 py-0.5 text-xs font-medium ${severityColors[selected.severity]}`}>{selected.severity}</span>
              </p>
              <p><span className="text-gray-500">Status:</span> <span className={`rounded px-1.5 py-0.5 text-xs font-medium ${statusColors[selected.status]}`}>{selected.status}</span></p>
              <p><span className="text-gray-500">Date:</span> <span className="text-white">{selected.date}</span></p>
              <p><span className="text-gray-500">Responders:</span> <span className="text-white">{selected.responders}</span></p>
              <div>
                <p className="text-gray-500 mb-1">Description</p>
                <p className="rounded-lg border border-rapid-border bg-rapid-dark/50 p-3 text-gray-300">
                  {selected.description || 'No description provided.'}
                </p>
              </div>

              <div className="border-t border-rapid-border pt-3">
                <h4 className="mb-2 font-medium text-white">Timeline</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 text-gray-400">
                    <span className="h-2 w-2 rounded-full bg-rapid-red" />
                    {selected.date} — Reported
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    <span className="h-2 w-2 rounded-full bg-gray-500" />
                    Verified
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    <span className="h-2 w-2 rounded-full bg-gray-500" />
                    {assignedResponder ? `Assigned to ${assignedResponder.name}` : 'Unassigned'}
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    <span className="h-2 w-2 rounded-full bg-gray-500" />
                    Status: {selected.status}
                  </li>
                </ul>
              </div>

              <div className="border-t border-rapid-border pt-3">
                <h4 className="mb-2 font-medium text-white">Case notes</h4>
                <textarea
                  placeholder="Add a note for responders..."
                  rows={2}
                  className="w-full rounded-lg border border-rapid-border bg-rapid-dark px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                />
                <p className="mt-1 text-xs text-gray-500">Notes are visible to assigned responders and coordinators.</p>
              </div>

              <div className="border-t border-rapid-border pt-3">
                <h4 className="mb-2 font-medium text-white">Related incidents</h4>
                <p className="text-xs text-gray-400">No related incidents linked. <button type="button" className="text-rapid-red hover:underline">Link incident</button></p>
              </div>

              <div className="border-t border-rapid-border pt-3">
                <h4 className="mb-2 font-medium text-white">Closure checklist</h4>
                <ul className="space-y-1 text-sm text-gray-400">
                  <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded border-rapid-border" /> Response verified</label></li>
                  <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded border-rapid-border" /> Documentation complete</label></li>
                  <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded border-rapid-border" /> Reporter notified</label></li>
                </ul>
                <button type="button" className="mt-2 rounded border border-rapid-border px-3 py-1 text-xs text-gray-300 hover:bg-rapid-border">Mark as closed</button>
              </div>

              <div className="border-t border-rapid-border pt-3">
                <p className="text-xs text-gray-500">Archive / retention: Retained per policy. <span className="text-gray-400">View policy</span></p>
              </div>

              {isCoordinator && (
                <div className="mt-4 border-t border-rapid-border pt-4">
                  <h4 className="mb-2 flex items-center gap-2 font-medium text-white">
                    <UserPlus className="h-4 w-4" />
                    Assign this incident to a responder
                  </h4>
                  <p className="mb-2 text-xs text-gray-400">Choose the responder you want to assign this task to.</p>
                  {assignedResponder ? (
                    <p className="text-gray-300">
                      Assigned to <span className="font-medium text-white">{assignedResponder.name}</span>
                      <span className="ml-1 text-gray-500">({assignedResponder.role})</span>
                      <button
                        type="button"
                        onClick={() => assign(selected.id, '')}
                        className="ml-2 text-xs text-rapid-red hover:underline"
                      >
                        Unassign
                      </button>
                    </p>
                  ) : (
                    <>
                      <select
                        value={assignResponderId}
                        onChange={(e) => setAssignResponderId(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-rapid-border bg-rapid-dark px-3 py-2 text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                      >
                        <option value="">Select responder</option>
                        {availableResponders.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name} — {r.role} ({r.status})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={handleAssign}
                        disabled={!assignResponderId}
                        className="mt-2 w-full rounded-lg bg-rapid-red py-2 text-sm font-medium text-white transition-colors hover:bg-rapid-red-hover disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Assign task to selected responder
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
