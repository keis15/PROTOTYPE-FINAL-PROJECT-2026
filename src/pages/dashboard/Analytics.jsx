import React, { useState } from 'react'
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
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts'
import { FileText, Clock, CheckCircle, Users, Download } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import {
  analyticsKpis,
  incidentVolumeData,
  categoryCounts,
  responseTimeTrend,
  incidentsByDistrict,
  hourlyPattern,
  performanceMetrics,
} from '../../data/analytics'

const iconMap = { report: FileText, clock: Clock, check: CheckCircle, users: Users }

export function Analytics() {
  const [period, setPeriod] = useState('Monthly')

  return (
    <DashboardLayout
      title="Analytics"
      subtitle="Performance metrics and Incident intelligence"
      headerAction={
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:hover:bg-rapid-border">
            Custom report builder
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:hover:bg-rapid-border">
            Scheduled reports
          </button>
          <div className="flex rounded-lg border border-rapid-border bg-rapid-card p-0.5 dark:bg-rapid-card">
            {['Weekly', 'Monthly', 'Yearly'].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  period === p ? 'bg-rapid-red text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-4 py-2 text-sm text-white hover:bg-rapid-border">
            <Download className="h-4 w-4" />
            Export
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 dark:border-rapid-border dark:bg-rapid-card">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Filters:</span>
          <select className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-rapid-border dark:bg-rapid-dark dark:text-white">
            <option>Date range: Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <select className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-rapid-border dark:bg-rapid-dark dark:text-white">
            <option>Incident type: All</option>
          </select>
          <select className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-rapid-border dark:bg-rapid-dark dark:text-white">
            <option>Location: All districts</option>
          </select>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {analyticsKpis.map((kpi) => {
            const Icon = iconMap[kpi.icon]
            return (
              <div
                key={kpi.label}
                className="rounded-xl border border-rapid-border bg-rapid-card p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold text-white">{kpi.value}</p>
                    <p className="text-sm text-gray-400">{kpi.label}</p>
                    <p className="text-xs text-gray-500">{kpi.sub}</p>
                    <p className={`mt-1 text-xs font-medium ${kpi.trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
                      {kpi.trendUp ? '↑' : '↓'} {kpi.trend}
                    </p>
                  </div>
                  {Icon && (
                    <div className="rounded-lg bg-rapid-red/20 p-2 text-rapid-red">
                      <Icon className="h-5 w-5" />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <h3 className="font-semibold text-white">Incident Volume</h3>
            <p className="text-sm text-gray-400">Reported vs Resolved over time</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={incidentVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 140]} />
                  <Tooltip contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }} />
                  <Bar dataKey="reported" fill="#DC2626" name="Reported" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="resolved" fill="#10B981" name="Resolved" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <h3 className="font-semibold text-white">By Category</h3>
            <div className="mt-4 flex h-64">
              <ResponsiveContainer width="50%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryCounts}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="count"
                    nameKey="name"
                  >
                    {categoryCounts.map((entry, i) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col justify-center gap-1 text-sm">
                {categoryCounts.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-400">{item.name}</span>
                    <span className="text-white">({item.count})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <h3 className="font-semibold text-white">Response Time Trend</h3>
            <p className="text-sm text-gray-400">Average response time vs target (7 min)</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={responseTimeTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
                  <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 15]} />
                  <Tooltip contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }} />
                  <Line type="monotone" dataKey="target" stroke="#10B981" strokeDasharray="5 5" name="Target (7 min)" />
                  <Line type="monotone" dataKey="time" stroke="#2563EB" strokeWidth={2} name="Actual" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <h3 className="font-semibold text-white">Incidents by District</h3>
            <p className="text-sm text-gray-400">Geographic distribution</p>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={incidentsByDistrict} layout="vertical" margin={{ left: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis type="number" stroke="#9CA3AF" domain={[0, 200]} />
                  <YAxis type="category" dataKey="district" stroke="#9CA3AF" width={40} />
                  <Tooltip contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }} />
                  <Bar dataKey="count" fill="#F59E0B" name="Incidents" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <h3 className="font-semibold text-white">Hourly Pattern</h3>
            <p className="text-sm text-gray-400">Incident volume by hour of day</p>
            <div className="mt-4 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyPattern}>
                  <defs>
                    <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="hour" stroke="#9CA3AF" fontSize={10} />
                  <YAxis stroke="#9CA3AF" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#1A1B26', border: '1px solid #2A2B3D' }} />
                  <Area type="monotone" dataKey="count" stroke="#2563EB" fill="url(#hourGrad)" name="Incidents" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <h3 className="font-semibold text-white">Performance Metrics</h3>
            <div className="mt-4 space-y-4">
              {performanceMetrics.map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{m.label}</span>
                    <span className="text-white">{m.value}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-rapid-border">
                    <div
                      className={`h-full rounded-full ${
                        m.color === 'green' ? 'bg-emerald-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${m.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
