import React from 'react'
import { useTheme } from '../../context/ThemeContext'
import { Logo } from '../ui/Logo'

const COPYRIGHT = 'Copyright © 2026 Rapidaid-Community reporting emergency. All Rights Reserved.'

export function AppFooter({ showLogo = true, compact = false }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <footer
      className={`border-t ${isDark ? 'border-rapid-border bg-rapid-sidebar' : 'border-gray-200 bg-white'} ${compact ? 'py-4' : 'py-6'}`}
    >
      <div className={`mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-2 px-4 py-3 sm:flex-row sm:py-4 ${showLogo ? 'sm:justify-between' : 'sm:justify-center'}`}>
        {showLogo && <Logo />}
        <p className={`text-center text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
          {COPYRIGHT}
        </p>
      </div>
    </footer>
  )
}
