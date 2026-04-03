import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShieldCheck, ArrowLeft } from 'lucide-react'
import { Logo } from '../../components/ui/Logo'
import { AppFooter } from '../../components/layout/AppFooter'
import { useAuth } from '../../context/AuthContext'

export function VerifyAccount() {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const { user, verify, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!code.trim()) {
      setError('Please enter the security code.')
      return
    }
    const redirectPath = verify(code.trim())
    if (redirectPath) {
      navigate(redirectPath, { replace: true })
    } else {
      setError('Session expired. Please sign in again.')
    }
  }

  if (!isAuthenticated) {
    navigate('/login', { replace: true })
    return null
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-rapid-dark">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-md animate-fade-in">
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </button>
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rapid-red/10 text-rapid-red">
            <ShieldCheck className="h-8 w-8" />
          </div>
        </div>
        <h1 className="mt-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
          Verify your account
        </h1>
        <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
          We&apos;ve sent a security code to <strong className="text-gray-900 dark:text-white">{user?.email}</strong>.
          Enter it below to complete sign-in.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="code" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Security code
            </label>
            <input
              id="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
              placeholder="Enter 6-digit code"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-center text-lg tracking-[0.4em] text-gray-900 placeholder-gray-400 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
              required
            />
            <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
              For this demo, any number works to complete verification.
            </p>
          </div>
          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-lg bg-rapid-red py-3 font-semibold text-white transition-colors hover:bg-rapid-red-hover"
          >
            Verify and continue
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Didn&apos;t receive the code?{' '}
          <button type="button" className="font-medium text-rapid-red hover:underline">
            Resend code
          </button>
        </p>
      </div>
    </div>
    <AppFooter showLogo={false} compact />
    </div>
  )
}
