import { createContext, useContext, useState, useEffect } from 'react'
import { ROLES } from '../data/constants'

const AUTH_KEY = 'rapidaid_auth'

function getStoredAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (data && data.user && data.role) return data
  } catch (_) {}
  return null
}

function setStoredAuth(user, role, verified = false) {
  try {
    localStorage.setItem(AUTH_KEY, JSON.stringify({ user, role, verified }))
  } catch (_) {}
}

function clearStoredAuth() {
  try {
    localStorage.removeItem(AUTH_KEY)
  } catch (_) {}
}

/** Returns redirect path based on email (demo: type responder/coordinator/community/admin in email) */
export function getRedirectPathForRole(role) {
  switch (role) {
    case ROLES.RESPONDER:
      return '/responder'
    case ROLES.COORDINATOR:
      return '/dashboard'
    case ROLES.COMMUNITY_MEMBER:
    case ROLES.CITIZEN:
      return '/portal'
    case ROLES.ADMINISTRATOR:
      return '/admin'
    default:
      return '/dashboard'
  }
}

/** Detect role from login email for demo */
function detectRoleFromEmail(email) {
  if (!email || typeof email !== 'string') return ROLES.COORDINATOR
  const e = email.toLowerCase().trim()
  if (e.includes('responder')) return ROLES.RESPONDER
  if (e.includes('coordinator')) return ROLES.COORDINATOR
  if (e.includes('community')) return ROLES.COMMUNITY_MEMBER
  if (e.includes('admin') || e.includes('administrator')) return ROLES.ADMINISTRATOR
  return ROLES.COORDINATOR
}

function initialsForRole(role, email) {
  const r = (role || '').toLowerCase()
  if (r.includes('responder')) return 'RE'
  if (r.includes('coordinator')) return 'CO'
  if (r.includes('community')) return 'CM'
  if (r.includes('admin')) return 'AD'
  return 'US'
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(ROLES.CITIZEN)
  const [verified, setVerified] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const stored = getStoredAuth()
    if (stored) {
      setUser(stored.user)
      setRole(stored.role)
      setVerified(!!stored.verified)
    }
    setHydrated(true)
  }, [])

  const login = (email, _password) => {
    const detectedRole = detectRoleFromEmail(email)
    const name = detectedRole === ROLES.COMMUNITY_MEMBER ? 'Community Member' : detectedRole
    const newUser = {
      email: email || 'user@rapidaid.org',
      name,
      initials: initialsForRole(detectedRole, email),
    }
    setUser(newUser)
    setRole(detectedRole)
    setVerified(false)
    setStoredAuth(newUser, detectedRole, false)
    return '/verify'
  }

  const verify = (securityCode) => {
    if (!user || !role) return null
    setVerified(true)
    setStoredAuth(user, role, true)
    return getRedirectPathForRole(role)
  }

  const register = (data) => {
    const first = data.firstName || ''
    const last = data.lastName || ''
    const roleChoice = data.role || ROLES.COMMUNITY_MEMBER
    const newUser = {
      email: data.email,
      name: roleChoice === ROLES.COMMUNITY_MEMBER ? 'Community Member' : `${first} ${last}`.trim() || 'User',
      initials: first && last ? `${first[0]}${last[0]}`.toUpperCase() : initialsForRole(roleChoice),
    }
    setUser(newUser)
    setRole(roleChoice)
    setVerified(false)
    setStoredAuth(newUser, roleChoice, false)
    return '/verify'
  }

  const logout = () => {
    setUser(null)
    setRole(ROLES.CITIZEN)
    setVerified(false)
    clearStoredAuth()
  }

  return (
    <AuthContext.Provider value={{ user, role, verified, login, register, logout, verify, isAuthenticated: !!user, hydrated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
