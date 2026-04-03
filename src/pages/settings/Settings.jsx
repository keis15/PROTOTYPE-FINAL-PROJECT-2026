import React, { useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

export function Settings() {
  const { user, role } = useAuth()
  const { theme, setTheme } = useTheme()
  const [fullName, setFullName] = useState(user?.name || 'Community Member')
  const [email, setEmail] = useState(user?.email || 'user@rapidaid.org')
  const [emailNotif, setEmailNotif] = useState(true)
  const [smsNotif, setSmsNotif] = useState(true)
  const [pushNotif, setPushNotif] = useState(true)
  const [criticalNotif, setCriticalNotif] = useState(true)

  return (
    <DashboardLayout
      title="Settings"
      subtitle="Manage your account and preferences"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-rapid-border bg-rapid-card p-6">
            <h3 className="text-lg font-semibold text-white">Profile</h3>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm text-gray-400">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border border-rapid-border bg-rapid-dark px-4 py-2.5 text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-gray-400">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-rapid-border bg-rapid-dark px-4 py-2.5 text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-gray-400">Role</label>
                <input
                  type="text"
                  value={role}
                  readOnly
                  className="w-full cursor-not-allowed rounded-lg border border-rapid-border bg-rapid-dark px-4 py-2.5 text-gray-500"
                />
              </div>
              <button className="w-full rounded-lg bg-rapid-red py-2.5 font-medium text-white transition-colors hover:bg-rapid-red-hover">
                Save Changes
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-rapid-border bg-rapid-card p-6">
            <h3 className="text-lg font-semibold text-white">Notification Preferences</h3>
            <div className="mt-4 space-y-4">
              {[
                { label: 'Email notifications', state: emailNotif, set: setEmailNotif },
                { label: 'SMS alerts', state: smsNotif, set: setSmsNotif },
                { label: 'Push notifications', state: pushNotif, set: setPushNotif },
                { label: 'Critical incident alerts', state: criticalNotif, set: setCriticalNotif },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-gray-300">{item.label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.state}
                    onClick={() => item.set(!item.state)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      item.state ? 'bg-rapid-red' : 'bg-rapid-border'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        item.state ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-rapid-border dark:bg-rapid-card">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Appearance</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Choose light or dark theme for the interface.</p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 transition-colors ${
                  theme === 'light'
                    ? 'border-rapid-red bg-rapid-red/10 text-rapid-red'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-400 dark:hover:bg-rapid-border/50'
                }`}
              >
                <Sun className="h-5 w-5" />
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 transition-colors ${
                  theme === 'dark'
                    ? 'border-rapid-red bg-rapid-red/10 text-rapid-red'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-400 dark:hover:bg-rapid-border/50'
                }`}
              >
                <Moon className="h-5 w-5" />
                Dark
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-rapid-border dark:bg-rapid-card">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Security</h3>
            <div className="mt-4 space-y-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">Account verification: Verified (security code completed).</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Session timeout: 30 min inactivity (configurable by admin).</p>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">
                Change Password
              </button>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">
                Enable Two-Factor Authentication
              </button>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">
                View Login History
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-rapid-border dark:bg-rapid-card">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Privacy & Security</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Data anonymization, consent, and compliance.</p>
            <div className="mt-4 space-y-2">
              <p className="text-xs text-gray-500 dark:text-gray-400">Anonymization status: Active for academic data.</p>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">Consent management</button>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">Privacy policy & acceptance</button>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">Data sharing controls</button>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">Report security incident</button>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-rapid-border dark:bg-rapid-card">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Mobile / Field response</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Options for responders in the field.</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Share GPS location during response</span>
                <button type="button" role="switch" className="relative h-6 w-11 rounded-full bg-gray-200 dark:bg-rapid-border" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Offline mode (cache incidents)</span>
                <button type="button" role="switch" className="relative h-6 w-11 rounded-full bg-gray-200 dark:bg-rapid-border" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700 dark:text-gray-300">Low-bandwidth mode</span>
                <button type="button" role="switch" className="relative h-6 w-11 rounded-full bg-gray-200 dark:bg-rapid-border" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-rapid-border dark:bg-rapid-card">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Data & Privacy</h3>
            <div className="mt-4 space-y-2">
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">
                Export My Data
              </button>
              <button className="w-full rounded-lg border border-gray-200 py-2.5 text-left pl-4 text-gray-700 hover:bg-gray-50 dark:border-rapid-border dark:text-gray-300 dark:hover:bg-rapid-border/50">
                Privacy Settings
              </button>
              <button className="mt-4 w-full rounded-lg py-2.5 text-left pl-4 font-medium text-rapid-red hover:underline">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
