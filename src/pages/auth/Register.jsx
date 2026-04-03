import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { Logo } from '../../components/ui/Logo'
import { AppFooter } from '../../components/layout/AppFooter'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../data/constants'

export function Register() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: ROLES.COMMUNITY_MEMBER,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (name === 'password' || name === 'confirmPassword') {
      setError('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match. Please confirm the same password.')
      return
    }
    const redirectPath = register(form)
    navigate(redirectPath)
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-rapid-dark">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg animate-fade-in">
        <Link
          to="/login"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <h1 className="text-center text-2xl font-bold text-gray-900 dark:text-white">Create your account</h1>
        <p className="mt-1 text-center text-gray-500 dark:text-gray-400">Join as a community member to report emergencies and track your reports</p>
        <div className="mt-3 rounded-lg border border-sky-500/40 bg-sky-500/10 px-4 py-3 text-center text-sm text-sky-800 dark:text-sky-200">
          Only community members can self-register. Responders, coordinators, and administrators are added by your organization.
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">First Name</label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First name"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">Last Name</label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last name"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white"
                required
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+25070 000 0000"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">Password</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={handleChange}
                placeholder="Min 8 characters"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pr-10 text-gray-900 placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red dark:border-rapid-border dark:bg-rapid-card dark:text-white dark:placeholder-gray-500"
              minLength={8}
              required
            />
            {error && (
              <p className="mt-1 text-xs text-red-500">
                {error}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-rapid-red py-3 font-semibold text-white transition-colors hover:bg-rapid-red-hover"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-rapid-red hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
    <AppFooter showLogo={false} compact />
    </div>
  )
}
