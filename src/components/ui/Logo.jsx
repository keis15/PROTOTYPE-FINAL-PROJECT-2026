import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

export function Logo({ variant = 'default', className = '' }) {
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const isCompact = variant === 'compact'
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 transition-opacity hover:opacity-90 ${className}`}
    >
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rapid-red text-white"
        aria-hidden
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
        </svg>
      </span>
      {!isCompact && <span className={`font-semibold ${isLight ? 'text-gray-900' : 'text-white'}`}>RapidAid</span>}
    </Link>
  )
}
