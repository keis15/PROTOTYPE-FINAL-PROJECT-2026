import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Users, FileText, Database, Lock, Package } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'

export function AdminDashboard() {
  return (
    <DashboardLayout
      title="Super Admin"
      subtitle="System-wide management and settings"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Users className="h-5 w-5 text-rapid-red" />
              <span className="text-sm">Total users</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">1,247</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <FileText className="h-5 w-5" />
              <span className="text-sm">Incidents (30d)</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">892</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Database className="h-5 w-5" />
              <span className="text-sm">Storage</span>
            </div>
            <p className="mt-1 text-2xl font-bold text-white">64%</p>
            <p className="text-xs text-gray-500">used</p>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Shield className="h-5 w-5 text-emerald-500" />
              <span className="text-sm">System status</span>
            </div>
            <p className="mt-1 text-lg font-bold text-emerald-400">Operational</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-6">
            <h3 className="text-lg font-semibold text-white">User management</h3>
            <p className="mt-1 text-sm text-gray-400">Manage roles, permissions, and access</p>
            <div className="mt-4 space-y-2">
              <Link
                to="/responders"
                className="block rounded-lg border border-rapid-border py-2.5 pl-4 text-sm text-gray-300 hover:bg-rapid-border"
              >
                Responders
              </Link>
              <button type="button" className="block w-full rounded-lg border border-rapid-border py-2.5 pl-4 text-left text-sm text-gray-300 hover:bg-rapid-border">
                Invite users
              </button>
              <button type="button" className="block w-full rounded-lg border border-rapid-border py-2.5 pl-4 text-left text-sm text-gray-300 hover:bg-rapid-border">
                Role matrix
              </button>
            </div>
          </div>
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-6">
            <h3 className="text-lg font-semibold text-white">System & security</h3>
            <p className="mt-1 text-sm text-gray-400">Audit logs, backups, and security</p>
            <div className="mt-4 space-y-2">
              <Link
                to="/audit"
                className="flex w-full items-center gap-2 rounded-lg border border-rapid-border py-2.5 pl-4 text-left text-sm text-gray-300 hover:bg-rapid-border"
              >
                <FileText className="h-4 w-4" />
                Audit logs
              </Link>
              <button type="button" className="flex w-full items-center gap-2 rounded-lg border border-rapid-border py-2.5 pl-4 text-left text-sm text-gray-300 hover:bg-rapid-border">
                <Database className="h-4 w-4" />
                Backups
              </button>
              <button type="button" className="flex w-full items-center gap-2 rounded-lg border border-rapid-border py-2.5 pl-4 text-left text-sm text-gray-300 hover:bg-rapid-border">
                <Lock className="h-4 w-4" />
                Security settings
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-rapid-border bg-rapid-card p-6">
          <h3 className="text-lg font-semibold text-white">Quick links</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/dashboard" className="rounded-lg bg-rapid-red/20 px-4 py-2 text-sm font-medium text-rapid-red hover:bg-rapid-red/30">Command Center</Link>
            <Link to="/analytics" className="rounded-lg bg-rapid-red/20 px-4 py-2 text-sm font-medium text-rapid-red hover:bg-rapid-red/30">Analytics</Link>
            <Link to="/incidents" className="rounded-lg bg-rapid-red/20 px-4 py-2 text-sm font-medium text-rapid-red hover:bg-rapid-red/30">Incidents</Link>
            <Link to="/resources" className="rounded-lg bg-rapid-red/20 px-4 py-2 text-sm font-medium text-rapid-red hover:bg-rapid-red/30">Resources</Link>
            <Link to="/settings" className="rounded-lg border border-rapid-border px-4 py-2 text-sm font-medium text-gray-300 hover:bg-rapid-border">Settings</Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
