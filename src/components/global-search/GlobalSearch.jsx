import React, { useState, useMemo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  X,
  AlertTriangle,
  Users,
  Package,
  DollarSign,
  Bell,
  ArrowRight,
  Command,
} from 'lucide-react'
import { incidents } from '../../data/incidents'
import { responders } from '../../data/responders'
import { resources } from '../../data/resources'
import { financialDonations, equipmentDonations } from '../../data/donations'
import { notifications } from '../../data/notifications'

const MAX_PER_SECTION = 5
const SECTION_ORDER = ['incidents', 'responders', 'resources', 'donations', 'notifications']

function matchQuery(text, q) {
  if (!text || !q) return false
  return String(text).toLowerCase().includes(q.toLowerCase())
}

function searchAll(query) {
  const q = query.trim().toLowerCase()
  if (!q) return { incidents: [], responders: [], resources: [], donations: [], notifications: [] }

  const inc = incidents.filter(
    (i) =>
      matchQuery(i.id, q) ||
      matchQuery(i.type, q) ||
      matchQuery(i.location, q) ||
      matchQuery(i.description, q)
  ).slice(0, MAX_PER_SECTION)

  const resp = responders.filter(
    (r) =>
      matchQuery(r.name, q) ||
      matchQuery(r.role, q) ||
      matchQuery(r.station, q)
  ).slice(0, MAX_PER_SECTION)

  const res = resources.filter(
    (r) =>
      matchQuery(r.name, q) ||
      matchQuery(r.type, q) ||
      matchQuery(r.category, q) ||
      matchQuery(r.location, q)
  ).slice(0, MAX_PER_SECTION)

  const fin = financialDonations.filter(
    (d) =>
      matchQuery(d.donorName, q) ||
      matchQuery(d.id, q) ||
      matchQuery(d.reference, q)
  ).slice(0, MAX_PER_SECTION)

  const eq = equipmentDonations.filter(
    (d) =>
      matchQuery(d.donorName, q) ||
      matchQuery(d.description, q) ||
      matchQuery(d.id, q)
  ).slice(0, MAX_PER_SECTION)

  const notif = notifications.filter(
    (n) =>
      matchQuery(n.title, q) ||
      matchQuery(n.description, q) ||
      matchQuery(n.category, q)
  ).slice(0, MAX_PER_SECTION)

  return {
    incidents: inc,
    responders: resp,
    resources: res,
    donations: [...fin.map((d) => ({ ...d, kind: 'financial' })), ...eq.map((d) => ({ ...d, kind: 'equipment' }))].slice(0, MAX_PER_SECTION),
    notifications: notif,
  }
}

const sectionConfig = {
  incidents: { label: 'Incidents', icon: AlertTriangle, to: '/incidents' },
  responders: { label: 'Responders', icon: Users, to: '/responders' },
  resources: { label: 'Resources', icon: Package, to: '/resources' },
  donations: { label: 'Donations', icon: DollarSign, to: '/donations' },
  notifications: { label: 'Notifications', icon: Bell, to: '/notifications' },
}

export function GlobalSearch({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  const results = useMemo(() => searchAll(query), [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  const totalCount =
    results.incidents.length +
    results.responders.length +
    results.resources.length +
    results.donations.length +
    results.notifications.length

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[10vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-rapid-border bg-rapid-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-rapid-border px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-gray-500" />
          <input
            ref={inputRef}
            type="search"
            placeholder="Search incidents, responders, resources, donations, notifications..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
            autoComplete="off"
          />
          <kbd className="hidden rounded border border-rapid-border bg-rapid-dark px-2 py-1 text-xs text-gray-400 sm:inline-block">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-gray-400 hover:bg-rapid-border hover:text-white"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto py-2">
          {!query.trim() ? (
            <div className="px-4 py-8 text-center text-gray-500">
              <Command className="mx-auto h-10 w-10 mb-2 opacity-50" />
              <p className="text-sm">Type to search across the system.</p>
              <p className="mt-1 text-xs">Incidents, responders, resources, donations, notifications</p>
            </div>
          ) : totalCount === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500">
              <Search className="mx-auto h-10 w-10 mb-2 opacity-50" />
              <p className="text-sm">No results for &quot;{query}&quot;</p>
            </div>
          ) : (
            <div className="space-y-1">
              {SECTION_ORDER.map((key) => {
                const config = sectionConfig[key]
                const items = key === 'donations' ? results.donations : results[key]
                if (!items || items.length === 0) return null

                const Icon = config.icon
                return (
                  <div key={key} className="px-2">
                    <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      <Icon className="h-3.5 w-3.5" />
                      {config.label}
                    </div>
                    {key === 'incidents' &&
                      items.map((i) => (
                        <Link
                          key={i.id}
                          to="/incidents"
                          onClick={onClose}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-rapid-border/50"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-mono text-gray-400">{i.id}</span>
                            <span className="ml-2 text-white">{i.type} — {i.location}</span>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gray-500" />
                        </Link>
                      ))}
                    {key === 'responders' &&
                      items.map((r) => (
                        <Link
                          key={r.id}
                          to="/responders"
                          onClick={onClose}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-rapid-border/50"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-medium text-white">{r.name}</span>
                            <span className="ml-2 text-gray-400">{r.role}</span>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gray-500" />
                        </Link>
                      ))}
                    {key === 'resources' &&
                      items.map((r) => (
                        <Link
                          key={r.id}
                          to="/resources"
                          onClick={onClose}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-rapid-border/50"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-medium text-white">{r.name}</span>
                            <span className="ml-2 text-gray-400">{r.type} · {r.location}</span>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gray-500" />
                        </Link>
                      ))}
                    {key === 'donations' &&
                      items.map((d) => (
                        <Link
                          key={d.id}
                          to="/donations"
                          onClick={onClose}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-rapid-border/50"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-mono text-gray-400">{d.id}</span>
                            <span className="ml-2 text-white">
                              {d.donorName}
                              {d.kind === 'financial' ? ` · $${d.amount}` : ` · ${d.description?.slice(0, 40)}${d.description?.length > 40 ? '…' : ''}`}
                            </span>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gray-500" />
                        </Link>
                      ))}
                    {key === 'notifications' &&
                      items.map((n) => (
                        <Link
                          key={n.id}
                          to="/notifications"
                          onClick={onClose}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-rapid-border/50"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-medium text-white">{n.title}</span>
                            <span className="ml-2 text-gray-400">{n.category}</span>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-gray-500" />
                        </Link>
                      ))}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-rapid-border px-4 py-2 text-xs text-gray-500">
          <span>Click a result to open</span>
          <span className="flex items-center gap-1">
            <kbd className="rounded border border-rapid-border px-1.5 py-0.5">⌘</kbd>
            <kbd className="rounded border border-rapid-border px-1.5 py-0.5">K</kbd>
            to open search
          </span>
        </div>
      </div>
    </div>
  )
}
