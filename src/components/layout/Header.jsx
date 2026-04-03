import React from 'react'
import { Link } from 'react-router-dom'
import { Bell, Sun, Moon, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

export function Header({ title, subtitle, action, leftContent, onOpenGlobalSearch }) {
  const { user, role } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const initials = user?.initials || 'CM'

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-rapid-border dark:bg-rapid-card/95 sm:px-6">
      {leftContent}
      <div className="flex-1">
        {title && <h1 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h1>}
        {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        {action}
        {onOpenGlobalSearch && (
          <button
            type="button"
            onClick={onOpenGlobalSearch}
            className="flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-3 py-1.5 text-sm text-gray-400 transition-colors hover:border-rapid-red/50 hover:text-white"
            aria-label="Global search"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-rapid-border px-1.5 py-0.5 text-xs sm:inline-block">⌘K</kbd>
          </button>
        )}
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <span className="hidden rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:border-rapid-border dark:bg-rapid-border dark:text-gray-300 sm:inline-block">
          {role}
        </span>
        <Link
          to="/notifications"
          className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </Link>
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-rapid-red text-sm font-medium text-white"
          aria-hidden
        >
          {initials}
        </div>
      </div>
    </header>
  )
}
