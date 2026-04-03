import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { AlertTriangle, Clock, CheckCircle, Users } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { dashboardKpis, weeklyChartData, incidentByType } from '../../data/analytics'
import { incidents } from '../../data/incidents'
import { severityColors, statusColors } from '../../data/constants'

const iconMap = { alert: AlertTriangle, clock: Clock, check: CheckCircle, users: Users }

export function Dashboard() {
  return (
    <DashboardLayout
      title="Command Center"
      subtitle="Real-time overview of emergency operations."
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardKpis.map((kpi) => {
            const Icon = iconMap[kpi.icon]
            return (
              <div
                key={kpi.label}
                className="animate-slide-up rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-gray-300 dark:border-rapid-border dark:bg-rapid-card dark:shadow-none dark:hover:border-rapid-border/80"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{kpi.value}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{kpi.label}</p>
                    <p className={`mt-1 text-xs font-medium ${kpi.trendUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                      {kpi.trendUp ? '↑' : '↓'} {kpi.trend}
                    </p>
                  </div>
                  <div className="rounded-lg bg-rapid-red/10 p-2 text-rapid-red dark:bg-rapid-red/20">
                    {Icon && <Icon className="h-5 w-5" />}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
            <h3 className="font-semibold text-gray-900 dark:text-white">Weekly Overview</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Incidents vs Resolved</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 20]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="incidents" fill="#DC2626" name="Incidents" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="resolved" fill="#10B981" name="Resolved" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
            <h3 className="font-semibold text-gray-900 dark:text-white">By Type</h3>
            <div className="mt-4 flex h-64 items-center">
              <ResponsiveContainer width="50%" height="100%">
                <PieChart>
                  <Pie
                    data={incidentByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                  >
                    {incidentByType.map((entry, i) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }}
                    formatter={(v) => [`${v}%`, 'Share']}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1 text-sm">
                {incidentByType.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-500 dark:text-gray-400">{item.name}</span>
                    <span className="text-gray-900 dark:text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-rapid-border dark:bg-rapid-card dark:shadow-none">
          <h3 className="font-semibold text-gray-900 dark:text-white">Recent Incidents</h3>
          <div className="mt-4 space-y-2">
            {incidents.slice(0, 5).map((inc) => (
              <div
                key={inc.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 transition-colors hover:bg-gray-100 dark:border-rapid-border dark:bg-rapid-dark/50 dark:hover:bg-rapid-border/30"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{inc.id}</span>
                  <span className="text-gray-900 dark:text-white">
                    {inc.type} — {inc.location}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-500">{inc.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${severityColors[inc.severity] || 'bg-gray-600'}`}>
                    {inc.severity}
                  </span>
                  <span className={`rounded px-2 py-0.5 text-xs font-medium ${statusColors[inc.status] || 'bg-gray-600'}`}>
                    {inc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
