import React, { useState } from 'react'
import { AlertTriangle, Info, CheckCircle, AlertCircle, Mail, Trash2, X } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { notifications } from '../../data/notifications'

const typeConfig = {
  critical: { icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/20' },
  warning: { icon: AlertCircle, color: 'text-amber-500', bg: 'bg-amber-500/20' },
  info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/20' },
  success: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/20' },
}

export function NotificationsPage() {
  const [filter, setFilter] = useState('All')
  const [items, setItems] = useState(notifications)
  const [openPanel, setOpenPanel] = useState(null) // 'alert-config' | 'broadcast' | 'emergency' | null

  const unreadCount = items.filter((n) => n.unread).length

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  const filtered =
    filter.startsWith('Unread')
      ? items.filter((n) => n.unread)
      : filter === 'Critical'
        ? items.filter((n) => n.type === 'critical')
        : filter === 'Warning'
          ? items.filter((n) => n.type === 'warning')
          : filter === 'Info'
            ? items.filter((n) => n.type === 'info')
            : filter === 'Success'
              ? items.filter((n) => n.type === 'success')
              : filter === 'History'
                ? items
                : items

  return (
    <DashboardLayout
      title="Notifications"
      subtitle="Alerts, updates, and system messages"
      unreadNotifications={unreadCount}
    >
      <div className="space-y-4">
        {openPanel && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setOpenPanel(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Close"
          >
            <div
              className="w-full max-w-md rounded-xl border border-rapid-border bg-rapid-card p-4 shadow-xl dark:bg-rapid-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-rapid-border pb-3">
                <h3 className="font-semibold text-white">
                  {openPanel === 'alert-config' && 'Alert configuration'}
                  {openPanel === 'broadcast' && 'Broadcast message'}
                  {openPanel === 'emergency' && 'Emergency broadcast'}
                </h3>
                <button
                  type="button"
                  onClick={() => setOpenPanel(null)}
                  className="rounded p-1 text-gray-400 hover:bg-rapid-border hover:text-white"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-3 space-y-2 text-sm text-gray-400">
                {openPanel === 'alert-config' && (
                  <p>Configure alert channels, severity thresholds, and who receives notifications. (Placeholder — connect to settings when ready.)</p>
                )}
                {openPanel === 'broadcast' && (
                  <p>Compose and send a message to selected users or groups. (Placeholder — connect to broadcast API when ready.)</p>
                )}
                {openPanel === 'emergency' && (
                  <p className="text-rapid-red">Send an emergency broadcast to all responders. Use only for critical incidents. (Placeholder — connect to emergency API when ready.)</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h2>
            {unreadCount > 0 && (
              <span className="rounded bg-rapid-red px-2 py-0.5 text-xs font-medium text-white">
                {unreadCount} new
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setOpenPanel('alert-config')}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:hover:bg-rapid-border"
            >
              Alert configuration
            </button>
            <button
              onClick={() => setOpenPanel('broadcast')}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:hover:bg-rapid-border"
            >
              Broadcast message
            </button>
            <button
              onClick={() => setOpenPanel('emergency')}
              className="inline-flex items-center gap-2 rounded-lg border border-rapid-red bg-rapid-red px-4 py-2 text-sm font-medium text-white hover:bg-rapid-red-hover"
            >
              Emergency broadcast
            </button>
            <button
              onClick={markAllRead}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:hover:bg-rapid-border"
            >
              <CheckCircle className="h-4 w-4" />
              Mark all read
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', `Unread ${unreadCount}`, 'Critical', 'Warning', 'Info', 'Success', 'History'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === tab ? 'bg-rapid-red text-white' : 'bg-rapid-card text-gray-400 hover:bg-rapid-border hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.map((n) => {
            const config = typeConfig[n.type] || typeConfig.info
            const Icon = config.icon
            return (
              <div
                key={n.id}
                className={`flex gap-4 rounded-xl border border-rapid-border bg-rapid-card p-4 transition-colors hover:bg-rapid-border/50 ${
                  n.unread ? 'border-l-4 border-l-rapid-red' : ''
                }`}
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.bg} ${config.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white">{n.title}</p>
                  <p className="mt-0.5 text-sm text-gray-400">{n.description}</p>
                  <span className="mt-1 inline-block text-xs text-gray-500">{n.category}</span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-sm text-gray-500">{n.time}</span>
                  {n.unread && <span className="h-2 w-2 rounded-full bg-rapid-red" />}
                  <button className="rounded p-1 text-gray-500 hover:bg-rapid-border hover:text-white" aria-label="View">
                    <Mail className="h-4 w-4" />
                  </button>
                  <button className="rounded p-1 text-gray-500 hover:bg-rapid-border hover:text-red-400" aria-label="Delete">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
