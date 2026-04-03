import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  AlertTriangle,
  FileText,
  MapPin,
  BarChart3,
  Bell,
  Settings,
  LogOut,
  Users,
  ClipboardList,
  Package,
  DollarSign,
  Heart,
} from 'lucide-react'
import { Logo } from '../ui/Logo'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../data/constants'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/incidents', icon: AlertTriangle, label: 'Incidents' },
  { to: '/report', icon: FileText, label: 'Report' },
  { to: '/responders', icon: Users, label: 'Responders' },
  { to: '/map', icon: MapPin, label: 'Map' },
  { to: '/resources', icon: Package, label: 'Resources' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/donations', icon: DollarSign, label: 'Donations' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
]

const responderNavItems = [
  { to: '/responder', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/incidents', icon: AlertTriangle, label: 'Incidents' },
  { to: '/map', icon: MapPin, label: 'Map' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
]

const adminNavItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Admin' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Command Center' },
  { to: '/incidents', icon: AlertTriangle, label: 'Incidents' },
  { to: '/responders', icon: Users, label: 'Responders' },
  { to: '/map', icon: MapPin, label: 'Map' },
  { to: '/resources', icon: Package, label: 'Resources' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/donations', icon: DollarSign, label: 'Donations' },
  { to: '/audit', icon: ClipboardList, label: 'Audit log' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
]

const citizenNavItems = [
  { to: '/portal', icon: LayoutDashboard, label: 'Portal' },
  { to: '/report', icon: FileText, label: 'Report' },
  { to: '/donate', icon: Heart, label: 'Donate' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
]

export function Sidebar({ unreadCount = 0, open = false, onClose = () => {} }) {
  const { role, logout } = useAuth()
  const isCitizen = role === ROLES.CITIZEN || role === ROLES.COMMUNITY_MEMBER
  const isResponder = role === ROLES.RESPONDER
  const isAdmin = role === ROLES.ADMINISTRATOR
  const items = isAdmin ? adminNavItems : isResponder ? responderNavItems : isCitizen ? citizenNavItems : navItems

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}
      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen w-56 flex-col border-r border-gray-200 bg-white transition-transform duration-300 dark:border-rapid-border dark:bg-rapid-sidebar ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-4 dark:border-rapid-border">
        <Logo />
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-rapid-red/20 text-rapid-red dark:text-white [box-shadow:inset_4px_0_0_0_theme(colors.rapid.red)]'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span>{label}</span>
            {label === 'Notifications' && unreadCount > 0 && (
              <span className="ml-auto rounded-full bg-rapid-red px-2 py-0.5 text-xs text-white">
                {unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-gray-200 p-2 dark:border-rapid-border">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive ? 'bg-rapid-red/20 text-rapid-red dark:text-white' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white'
            }`
          }
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </NavLink>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
    </>
  )
}
