import React, { useState, useEffect } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { AppFooter } from './AppFooter'
import { GlobalSearch } from '../global-search/GlobalSearch'
import { Menu } from 'lucide-react'

export function DashboardLayout({ children, title, subtitle, headerAction, unreadNotifications = 0 }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setGlobalSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 dark:bg-rapid-dark">
      <Sidebar unreadCount={unreadNotifications} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-1 flex-col pl-0 transition-all duration-300 lg:pl-56">
        <Header
          title={title}
          subtitle={subtitle}
          action={headerAction}
          onOpenGlobalSearch={() => setGlobalSearchOpen(true)}
          leftContent={
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded p-2 text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          }
        />
        <main className="flex-1 p-4 sm:p-6">{children}</main>
        <AppFooter showLogo={false} compact />
      </div>
      <GlobalSearch open={globalSearchOpen} onClose={() => setGlobalSearchOpen(false)} />
    </div>
  )
}
