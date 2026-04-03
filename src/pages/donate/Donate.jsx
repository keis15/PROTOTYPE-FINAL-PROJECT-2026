import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Heart, Package, CreditCard, Shield, Lock, CheckCircle } from 'lucide-react'
import { Logo } from '../../components/ui/Logo'
import { AppFooter } from '../../components/layout/AppFooter'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { ROLES } from '../../data/constants'

export function Donate() {
  const { theme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, role } = useAuth()
  const isDark = theme === 'dark'
  const [amount, setAmount] = useState('')
  const [selectedType, setSelectedType] = useState('financial')
  const [recurring, setRecurring] = useState(false)
  const [equipmentDescription, setEquipmentDescription] = useState('')

  const handleBack = () => {
    const from = location.state?.from
    if (from && typeof from === 'string' && from.startsWith('/')) {
      navigate(from)
      return
    }
    if (window.history.length > 1) {
      navigate(-1)
      return
    }
    if (isAuthenticated && (role === ROLES.COMMUNITY_MEMBER || role === ROLES.CITIZEN)) {
      navigate('/portal')
      return
    }
    navigate('/')
  }

  return (
    <div className={`flex min-h-screen flex-col ${isDark ? 'bg-rapid-dark' : 'bg-gray-50'}`}>
      <header className={`sticky top-0 z-40 border-b backdrop-blur ${isDark ? 'border-rapid-border bg-rapid-sidebar/95' : 'border-gray-200 bg-white/95'}`}>
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleBack}
              className={`inline-flex items-center gap-2 text-sm font-medium ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <Logo />
          </div>
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium ${isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Home
            </Link>
            <Link
              to="/report"
              className="rounded-lg bg-rapid-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rapid-red-hover"
            >
              Report Emergency
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className={`border-b ${isDark ? 'border-rapid-border bg-rapid-card/50' : 'border-gray-200 bg-white'}`}>
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <p className={`text-center text-sm font-medium uppercase tracking-wider ${isDark ? 'text-rapid-red' : 'text-rapid-red'}`}>
              Support Our Mission
            </p>
            <h1 className={`mt-2 text-center text-3xl font-bold tracking-tight sm:text-4xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Your Donation Saves Lives
            </h1>
            <p className={`mx-auto mt-4 max-w-2xl text-center text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              RapidAid is a community emergency response platform. Every contribution helps us train responders, maintain equipment, and reach more people in crisis.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
              <span className={`inline-flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                <Shield className="h-4 w-4 text-rapid-red" />
                Secure & transparent
              </span>
              <span className={`inline-flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                <CheckCircle className="h-4 w-4 text-rapid-red" />
                Tax-deductible (where applicable)
              </span>
              <span className={`inline-flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                <Lock className="h-4 w-4 text-rapid-red" />
                Your data is protected
              </span>
            </div>
          </div>
        </section>

        {/* Donation type tabs */}
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedType('financial')}
              className={`inline-flex items-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-semibold transition-all ${
                selectedType === 'financial'
                  ? 'border-rapid-red bg-rapid-red text-white shadow-lg shadow-rapid-red/20'
                  : isDark
                    ? 'border-rapid-border bg-rapid-card text-gray-300 hover:border-rapid-red/50'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-rapid-red/50 hover:bg-gray-50'
              }`}
            >
              <CreditCard className="h-5 w-5" />
              Financial donation
            </button>
            <button
              type="button"
              onClick={() => setSelectedType('equipment')}
              className={`inline-flex items-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-semibold transition-all ${
                selectedType === 'equipment'
                  ? 'border-rapid-red bg-rapid-red text-white shadow-lg shadow-rapid-red/20'
                  : isDark
                    ? 'border-rapid-border bg-rapid-card text-gray-300 hover:border-rapid-red/50'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-rapid-red/50 hover:bg-gray-50'
              }`}
            >
              <Package className="h-5 w-5" />
              Equipment donation
            </button>
          </div>

          {selectedType === 'financial' && (
            <div className={`mt-8 rounded-2xl border-2 p-6 shadow-sm sm:p-8 ${isDark ? 'border-rapid-border bg-rapid-card' : 'border-gray-200 bg-white'}`}>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rapid-red/20">
                  <Heart className="h-6 w-6 text-rapid-red" />
                </div>
                <div>
                  <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Give once or monthly</h2>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Funds go directly to response capacity and community training.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className={`mb-3 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Choose an amount</p>
                <div className="flex flex-wrap gap-2">
                  {['25', '50', '100', '250', '500', '1000'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset)}
                      className={`rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition-all ${
                        amount === preset
                          ? 'border-rapid-red bg-rapid-red text-white'
                          : isDark
                            ? 'border-rapid-border bg-rapid-dark/50 text-gray-300 hover:border-rapid-red/50'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-rapid-red/50 hover:bg-rapid-red/5'
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="custom-amount" className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Or enter a custom amount
                </label>
                <div className="mt-2 flex rounded-xl border-2 border-rapid-border overflow-hidden">
                  <span className={`flex items-center border-r-2 border-rapid-border bg-rapid-dark px-4 py-3 text-lg font-semibold text-gray-400 ${isDark ? '' : 'bg-gray-100'}`}>$</span>
                  <input
                    id="custom-amount"
                    type="text"
                    inputMode="numeric"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                    className={`flex-1 min-w-0 px-4 py-3 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-rapid-red focus:ring-inset ${isDark ? 'bg-rapid-dark text-white placeholder-gray-500' : 'bg-white text-gray-900 placeholder-gray-400'}`}
                  />
                </div>
              </div>

              <label className="mt-6 flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={recurring}
                  onChange={(e) => setRecurring(e.target.checked)}
                  className="h-4 w-4 rounded border-rapid-border text-rapid-red focus:ring-rapid-red"
                />
                <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Make this a monthly recurring donation</span>
              </label>

              <div className="mt-6 flex flex-wrap items-center gap-2 rounded-lg border border-rapid-border bg-rapid-dark/30 px-4 py-3">
                <Lock className="h-4 w-4 shrink-0 text-rapid-red" />
                <p className="text-xs text-gray-500">
                  Payments are processed securely. In production, this would connect to a certified payment provider. This is a demo.
                </p>
              </div>

              <button
                type="button"
                disabled={!amount}
                className="mt-6 w-full rounded-xl bg-rapid-red py-3.5 text-base font-semibold text-white transition-colors hover:bg-rapid-red-hover disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
              >
                Continue to payment
              </button>
            </div>
          )}

          {selectedType === 'equipment' && (
            <div className={`mt-8 rounded-2xl border-2 p-6 shadow-sm sm:p-8 ${isDark ? 'border-rapid-border bg-rapid-card' : 'border-gray-200 bg-white'}`}>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rapid-red/20">
                  <Package className="h-6 w-6 text-rapid-red" />
                </div>
                <div>
                  <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Donate equipment or supplies</h2>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Vehicles, medical kits, communication gear, or other resources for responders.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="equipment-desc" className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Describe what you’d like to donate
                </label>
                <textarea
                  id="equipment-desc"
                  placeholder="e.g. 2 first-aid kits, 1 defibrillator, or a vehicle for field response..."
                  rows={4}
                  value={equipmentDescription}
                  onChange={(e) => setEquipmentDescription(e.target.value)}
                  className={`mt-2 w-full rounded-xl border-2 border-rapid-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rapid-red focus:ring-inset ${isDark ? 'bg-rapid-dark text-white placeholder-gray-500' : 'bg-white text-gray-900 placeholder-gray-400'}`}
                />
                <p className="mt-2 text-xs text-gray-500">
                  Our team will review and contact you to arrange pickup or drop-off.
                </p>
              </div>

              <button
                type="button"
                className="mt-6 rounded-xl bg-rapid-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-rapid-red-hover"
              >
                Submit donation offer
              </button>
            </div>
          )}

          <p className={`mt-8 text-center text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Thank you for supporting community emergency response.
          </p>
        </div>
      </main>

      <AppFooter showLogo />
    </div>
  )
}
