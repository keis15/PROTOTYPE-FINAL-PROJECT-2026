import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowRight, MapPin, Users, BarChart3, Bell, Shield } from 'lucide-react'
import { Logo } from '../../components/ui/Logo'
import { AppFooter } from '../../components/layout/AppFooter'
import { useTheme } from '../../context/ThemeContext'

export function Landing() {
  const [showHelp, setShowHelp] = useState(false)
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className={`min-h-screen ${isDark ? 'bg-rapid-dark' : 'bg-gray-50'}`}>
      <header className={`sticky top-0 z-50 border-b backdrop-blur ${isDark ? 'border-blue-500/30 bg-rapid-sidebar/95' : 'border-gray-200 bg-white/95 shadow-sm'}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className={`text-sm hover:opacity-90 ${isDark ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>Features</a>
            <a href="#how-it-works" className={`text-sm hover:opacity-90 ${isDark ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>How It Works</a>
            <a href="#impact" className={`text-sm hover:opacity-90 ${isDark ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>Impact</a>
            <Link to="/donate" className={`text-sm hover:opacity-90 ${isDark ? 'text-white/90 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>Donate</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className={`text-sm font-medium ${isDark ? 'text-white/90 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}
            >
              Sign In
            </Link>
            <Link
              to="/report"
              className="rounded-lg bg-rapid-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rapid-red-hover"
            >
              Report Emergency
            </Link>
          </div>
        </div>
      </header>

      <section className={`relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center ${isDark ? '' : 'bg-gradient-to-b from-white to-gray-100'}`}>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: isDark ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%231a1b26' fill-opacity='1' d='M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")` : 'none',
          }}
        />
        <span className={`mb-4 inline-flex items-center gap-1.5 rounded-full border border-rapid-red px-3 py-1 text-xs font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-rapid-red" />
          COMMUNITY EMERGENCY RESPONSE PLATFORM
        </span>
        <h1 className={`relative max-w-4xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Every Second <span className="text-rapid-red">Counts</span> In An Emergency
        </h1>
        <p className={`relative mt-4 max-w-2xl text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          RapidAid empowers communities to report emergencies, coordinate responders, and save lives through real-time incident management and intelligent dispatching.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/report"
            className="inline-flex items-center gap-2 rounded-lg bg-rapid-red px-6 py-3 font-semibold text-white transition-colors hover:bg-rapid-red-hover shadow-md"
          >
            <AlertTriangle className="h-5 w-5" />
            Report an Emergency
          </Link>
          <Link
            to="/register"
            className={`inline-flex items-center gap-2 rounded-lg border px-6 py-3 font-semibold transition-colors shadow-sm ${isDark ? 'border-white text-white hover:bg-white/10' : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'}`}
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="relative mt-12 flex justify-center">
          <span className={`flex h-10 w-6 animate-bounce items-start justify-center rounded-full border-2 ${isDark ? 'border-white/50' : 'border-gray-300'}`}>
            <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-white/80' : 'bg-gray-500'}`} />
          </span>
        </div>
      </section>

      <section id="impact" className={`border-t py-12 ${isDark ? 'border-rapid-border bg-rapid-card' : 'border-gray-200 bg-white'}`}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:grid-cols-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-rapid-red">2.4K+</div>
            <div className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Incidents Resolved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rapid-red">&lt; 8min</div>
            <div className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Avg Response Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rapid-red">340+</div>
            <div className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Active Responders</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-rapid-red">99.9%</div>
            <div className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>System Uptime</div>
          </div>
        </div>
      </section>

      <section id="features" className={`py-20 ${isDark ? '' : 'bg-gray-50'}`}>
        <span className="block text-center text-xs font-medium uppercase tracking-wider text-rapid-red">
          Capabilities
        </span>
        <h2 className={`mt-2 text-center text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Built for Rapid Response</h2>
        <p className={`mx-auto mt-2 max-w-2xl text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          A comprehensive platform covering every stage of emergency management — from citizen reporting to resolution analytics.
        </p>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { Icon: AlertTriangle, title: 'Emergency Reporting', desc: 'Citizens submit incidents digitally with photos, location, and severity levels.' },
            { Icon: MapPin, title: 'Location Mapping', desc: 'Interactive maps with incident pins, heat maps, and responder routing.' },
            { Icon: Users, title: 'Team Coordination', desc: 'Assign responders, manage workloads, and track response progress in real-time.' },
            { Icon: BarChart3, title: 'Analytics & Insight', desc: 'KPI dashboards, trend analysis, and custom reports for data-driven decisions.' },
            { Icon: Bell, title: 'Smart Notifications', desc: 'Multi-channel alerts via SMS, email, and in-app for instant coordination.' },
            { Icon: Shield, title: 'Security & Privacy', desc: 'Full data anonymization, audit trails, and role-based access control.' },
          ].map((item, i) => (
            <div
              key={item.title}
              className={`animate-slide-up rounded-xl border p-6 transition-all duration-300 hover:shadow-lg ${isDark ? 'border-rapid-border bg-rapid-card hover:border-rapid-red/50' : 'border-gray-200 bg-white hover:border-gray-300 shadow-sm'}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rapid-red/20 text-rapid-red">
                <item.Icon className="h-5 w-5" />
              </div>
              <h3 className={`mt-3 font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
              <p className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className={`border-t py-20 ${isDark ? 'border-rapid-border bg-rapid-card/50' : 'border-gray-200 bg-white'}`}>
        <span className="block text-center text-xs font-medium uppercase tracking-wider text-rapid-red">
          Process
        </span>
        <h2 className={`mt-2 text-center text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>How RapidAid Works</h2>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { num: 1, title: 'Report', desc: 'Community members submit emergency reports with location and details.', icon: '📋' },
            { num: 2, title: 'Dispatch', desc: 'System intelligently routes and assigns the nearest available responders.', icon: '⚡' },
            { num: 3, title: 'Respond', desc: 'Teams arrive on scene and update status in real-time.', icon: '⏱️' },
            { num: 4, title: 'Resolve', desc: 'Incidents are closed with verification and follow-up documentation.', icon: '✓' },
          ].map((step) => (
            <div key={step.num} className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-rapid-red text-xl text-rapid-red">
                {step.icon}
              </div>
              <span className={`mt-2 text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>#{step.num}</span>
              <h3 className={`mt-1 font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{step.title}</h3>
              <p className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`px-4 py-20 ${isDark ? '' : 'bg-gray-50'}`}>
        <div className={`mx-auto max-w-3xl rounded-2xl p-8 text-center shadow-xl md:p-12 ${isDark ? 'bg-gradient-to-br from-rapid-red/20 to-amber-900/20' : 'bg-white border border-gray-200'}`}>
          <h2 className={`text-2xl font-bold md:text-3xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Ready to Protect Your Community?
          </h2>
          <p className={`mt-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Join RapidAid and help build a safer, more responsive community.
          </p>
          <Link
            to="/register"
            className={`mt-6 inline-block rounded-lg border px-6 py-3 font-semibold transition-colors ${isDark ? 'border-white/50 bg-black/30 text-white hover:bg-white/10' : 'border-gray-300 bg-gray-50 text-gray-800 hover:bg-gray-100'}`}
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Floating help button */}
      <button
        type="button"
        onClick={() => setShowHelp(true)}
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-lg backdrop-blur ${isDark ? 'bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20' : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'}`}
      >
        <AlertTriangle className="h-4 w-4" />
        Help
      </button>

      {showHelp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className={`max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl p-5 shadow-2xl ${isDark ? 'bg-rapid-sidebar' : 'bg-white border border-gray-200'}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>How RapidAid helps you</h2>
                <p className={`mt-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Quick overview of the main features and modules available in this prototype.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                className={`rounded-full p-1 ${isDark ? 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'}`}
                aria-label="Close help"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className={`rounded-xl p-3 ${isDark ? 'bg-black/20' : 'bg-gray-50'}`}>
                <p className="text-xs font-semibold uppercase tracking-wide text-rapid-red">
                  Community
                </p>
                <ul className={`mt-1 list-disc space-y-1 pl-4 text-xs ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  <li>
                    <strong>Report emergencies</strong> with photos, location and details from the
                    <span className={isDark ? 'font-semibold text-white' : 'font-semibold text-gray-900'}> Report Emergency</span> page.
                  </li>
                  <li>
                    <strong>Track your cases</strong> and notifications from the citizen portal
                    after you sign in.
                  </li>
                  <li>
                    <strong>Support RapidAid</strong> financially or with equipment from the
                    <span className={isDark ? 'font-semibold text-white' : 'font-semibold text-gray-900'}> Donate</span> page.
                  </li>
                </ul>
              </div>

              <div className={`rounded-xl p-3 ${isDark ? 'bg-black/20' : 'bg-gray-50'}`}>
                <p className="text-xs font-semibold uppercase tracking-wide text-rapid-red">
                  Operations
                </p>
                <ul className={`mt-1 list-disc space-y-1 pl-4 text-xs ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  <li>
                    <strong>Incidents module</strong> – see all active and past cases, filter by
                    status, and open details.
                  </li>
                  <li>
                    <strong>Map & assignments</strong> – visualize incidents on the map and assign
                    responders.
                  </li>
                  <li>
                    <strong>Resources</strong> – manage vehicles, supplies, and personnel with
                    status, assignment, and pictures.
                  </li>
                </ul>
              </div>

              <div className={`rounded-xl p-3 ${isDark ? 'bg-black/20' : 'bg-gray-50'}`}>
                <p className="text-xs font-semibold uppercase tracking-wide text-rapid-red">
                  Governance
                </p>
                <ul className={`mt-1 list-disc space-y-1 pl-4 text-xs ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  <li>
                    <strong>Audit log</strong> – view a chronological history of important actions.
                  </li>
                  <li>
                    <strong>Analytics</strong> – high-level metrics and trends for decision makers.
                  </li>
                  <li>
                    <strong>Settings & roles</strong> – manage account preferences and role-based
                    access.
                  </li>
                </ul>
              </div>

              <p className={`mt-1 text-[11px] ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                This version is a demo. Some flows (payments, SMS, email) are simulated to show how
                the full system would work in production.
              </p>
            </div>
          </div>
        </div>
      )}

      <AppFooter showLogo />
    </div>
  )
}
