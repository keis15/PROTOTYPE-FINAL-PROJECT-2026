import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { Logo } from '../../components/ui/Logo'
import { AppFooter } from '../../components/layout/AppFooter'
import { useAuth } from '../../context/AuthContext'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const redirectPath = login(email, password)
    navigate(redirectPath)
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-rapid-dark">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-md animate-fade-in">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <p className="mt-1 text-center text-gray-500 dark:text-gray-400">Sign in to your RapidAid account</p>

        <div className="mt-4 rounded-lg border border-gray-200 bg-white/80 p-4 dark:border-rapid-border dark:bg-rapid-card/80">
          <ol className="mt-2 list-inside list-decimal space-y-1 text-xs text-gray-600 dark:text-gray-400">
            <li>In the <strong className="text-gray-700 dark:text-gray-300">Email</strong> field, enter a role: <span className="text-rapid-red">responder</span>, <span className="text-rapid-red">coordinator</span>, <span className="text-rapid-red">community</span>, or <span className="text-rapid-red">admin</span> (e.g. coordinator@test.com or just &quot;coordinator&quot;).</li>

          </ol>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">
              Email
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
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-white">
                Password
              </label>
              <Link to="/forgot-password" className="text-sm text-rapid-red hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-10 text-gray-900 placeholder-gray-400 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-rapid-red py-3 font-semibold text-white transition-colors hover:bg-rapid-red-hover"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-rapid-red hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
    <AppFooter showLogo={false} compact />
    </div>
  )
}
