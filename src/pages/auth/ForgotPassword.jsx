import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, KeyRound, CheckCircle } from 'lucide-react'
import { Logo } from '../../components/ui/Logo'
import { AppFooter } from '../../components/layout/AppFooter'

const STEPS = { EMAIL: 1, CODE_AND_PASSWORD: 2, SUCCESS: 3 }

export function ForgotPassword() {
  const [step, setStep] = useState(STEPS.EMAIL)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const handleSendCode = (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    setStep(STEPS.CODE_AND_PASSWORD)
  }

  const handleResetPassword = (e) => {
    e.preventDefault()
    setError('')
    if (!code.trim()) {
      setError('Please enter the verification code.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setStep(STEPS.SUCCESS)
  }

  if (step === STEPS.SUCCESS) {
    return (
      <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-rapid-dark">
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-md animate-fade-in text-center">
          <div className="mb-6 flex justify-center">
            <Logo />
          </div>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="h-10 w-10" />
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">Password reset successful</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Your password has been updated. You can now sign in with your new credentials.
          </p>
          <Link
            to="/login"
            className="mt-8 inline-flex w-full justify-center rounded-lg bg-rapid-red py-3 font-semibold text-white transition-colors hover:bg-rapid-red-hover"
          >
            Back to sign in
          </Link>
        </div>
        </div>
        <AppFooter showLogo={false} compact />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-rapid-dark">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-md animate-fade-in">
        <Link
          to="/login"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        {step === STEPS.EMAIL ? (
          <>
            <div className="flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rapid-red/10 text-rapid-red">
                <Mail className="h-7 w-7" />
              </div>
            </div>
            <h1 className="mt-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
              Reset your password
            </h1>
            <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
              Enter the email address associated with your account and we&apos;ll send you a verification code to reset your password.
            </p>

            <form onSubmit={handleSendCode} className="mt-8 space-y-5">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
                  required
                />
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
                Send verification code
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rapid-red/10 text-rapid-red">
                <KeyRound className="h-7 w-7" />
              </div>
            </div>
            <h1 className="mt-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
              Enter verification code
            </h1>
            <p className="mt-2 text-center text-gray-600 dark:text-gray-400">
              We&apos;ve sent a 6-digit code to <strong className="text-gray-900 dark:text-white">{email}</strong>. Enter it below along with your new password.
            </p>
            <p className="mt-1 text-center text-xs text-gray-500 dark:text-gray-400">
              For this demo, any code works.
            </p>

            <form onSubmit={handleResetPassword} className="mt-8 space-y-5">
              <div>
                <label htmlFor="code" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Verification code
                </label>
                <input
                  id="code"
                  type="text"
                  inputMode="numeric"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  placeholder="000000"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-center text-gray-900 placeholder-gray-400 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="new-password" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  New password
                </label>
                <input
                  id="new-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  minLength={8}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="confirm-password" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Confirm new password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
                  required
                />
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
                Reset password
              </button>
            </form>
            <button
              type="button"
              onClick={() => setStep(STEPS.EMAIL)}
              className="mt-4 w-full text-sm text-gray-500 hover:underline dark:text-gray-400"
            >
              Use a different email
            </button>
          </>
        )}

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <Link to="/login" className="font-medium text-rapid-red hover:underline">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
    <AppFooter showLogo={false} compact />
    </div>
  )
}
