import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertTriangle, MapPin, Camera, ArrowLeft, Search, ImagePlus } from 'lucide-react'
import { getMapEmbedUrl } from '../../utils/mapUrl'
import { AppFooter } from '../../components/layout/AppFooter'

const KIGALI_CENTER = { lat: -1.9536, lng: 30.0606 }

async function geocodePlace(query) {
  const q = encodeURIComponent(query.trim())
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`,
    { headers: { 'Accept-Language': 'en' } }
  )
  const data = await res.json()
  if (!data || data.length === 0) return null
  const first = data[0]
  return { lat: parseFloat(first.lat), lng: parseFloat(first.lon), display: first.display_name }
}

async function suggestPlaces(query) {
  if (!query || query.trim().length < 2) return []
  const q = encodeURIComponent(query.trim())
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=5`,
    { headers: { 'Accept-Language': 'en' } }
  )
  const data = await res.json()
  return (data || []).map((d) => ({
    id: d.place_id,
    name: d.display_name,
    lat: parseFloat(d.lat),
    lng: parseFloat(d.lon),
  }))
}

function getBboxFromCenter(lat, lng, delta = 0.015) {
  return [lng - delta, lat - delta, lng + delta, lat + delta].join(',')
}

const incidentTypes = ['Fire', 'Flood', 'Accident', 'Health Emergency', 'Security Threat', 'Natural Disaster', 'Infrastructure', 'Other']
const severityLevels = [
  { value: 'Low', desc: 'No immediate threat to life' },
  { value: 'Medium', desc: 'Potential risk if unaddressed' },
  { value: 'High', desc: 'Immediate danger to people' },
  { value: 'Critical', desc: 'Life-threatening emergency' },
]

export function ReportEmergency() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const cameraInputRef = useRef(null)
  const [type, setType] = useState('')
  const [severity, setSeverity] = useState('')
  const [location, setLocation] = useState('')
  const [placeQuery, setPlaceQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [mapCenter, setMapCenter] = useState(null)
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState('')
  const [description, setDescription] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [attachments, setAttachments] = useState([])
  const previewUrlsRef = useRef([])
  const [anonymous, setAnonymous] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (!placeQuery || placeQuery.trim().length < 2) {
      setSuggestions([])
      return
    }
    const t = setTimeout(async () => {
      try {
        const items = await suggestPlaces(placeQuery)
        if (!cancelled) setSuggestions(items)
      } catch {
        if (!cancelled) setSuggestions([])
      }
    }, 350)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [placeQuery])

  const handleSearchLocation = async (e) => {
    e.preventDefault()
    if (!placeQuery.trim()) return
    setLocationError('')
    setSuggestions([])
    setLocationLoading(true)
    try {
      const result = await geocodePlace(placeQuery)
      if (result) {
        setMapCenter({ lat: result.lat, lng: result.lng })
        setLocation(result.display)
        setPlaceQuery('')
        setSuggestions([])
      } else {
        setLocationError('Place not found. Try a different name or address.')
      }
    } catch {
      setLocationError('Search failed. Please try again.')
    } finally {
      setLocationLoading(false)
    }
  }

  const handleSelectSuggestion = (s) => {
    setMapCenter({ lat: s.lat, lng: s.lng })
    setLocation(s.name)
    setPlaceQuery('')
    setSuggestions([])
    setLocationError('')
  }

  const handleFileChange = (e) => {
    const list = e.target.files
    if (!list?.length) return
    const newFiles = Array.from(list)
    const maxSize = 10 * 1024 * 1024
    const allowed = newFiles.filter((f) => f.size <= maxSize)
    if (allowed.length < newFiles.length) setLocationError('Some files were skipped (max 10MB each).')
    const next = [...attachments, ...allowed].slice(0, 10)
    previewUrlsRef.current.forEach((url) => url && URL.revokeObjectURL(url))
    previewUrlsRef.current = next.map((f) => (f.type.startsWith('image/') ? URL.createObjectURL(f) : null))
    setAttachments(next)
    e.target.value = ''
  }

  const removeAttachment = (index) => {
    if (attachments[index]?.type.startsWith('image/') && previewUrlsRef.current[index]) {
      URL.revokeObjectURL(previewUrlsRef.current[index])
    }
    previewUrlsRef.current = previewUrlsRef.current.filter((_, i) => i !== index)
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }

  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => url && URL.revokeObjectURL(url))
      previewUrlsRef.current = []
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!location.trim()) {
      setLocationError('Please select a location using the search or “Use my current location”.')
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-rapid-dark">
        <div className="flex flex-1 flex-col items-center justify-center px-4">
          <div className="w-full max-w-md rounded-xl border border-rapid-border bg-rapid-card p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h1 className="mt-4 text-xl font-bold text-white">Report Submitted</h1>
            <p className="mt-2 text-gray-400">Your emergency report has been received. Reference number:</p>
            <p className="mt-2 font-mono text-lg font-semibold text-rapid-red">RA-2026-{Math.floor(1000 + Math.random() * 9000)}</p>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-rapid-red px-6 py-2 font-medium text-white transition-colors hover:bg-rapid-red-hover"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to previous page
            </button>
          </div>
        </div>
        <AppFooter showLogo={false} compact />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-rapid-dark">
      <header className="sticky top-0 z-40 border-b border-rapid-border bg-rapid-card/95 backdrop-blur">
        <div className="flex h-14 items-center px-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-rapid-border hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <Link to="/" className="ml-4 flex-1 text-center text-lg font-semibold text-white sm:ml-0">RapidAid</Link>
          <Link to="/login" className="shrink-0 text-sm text-gray-400 hover:text-white">Sign In</Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <span className="inline-block rounded bg-rapid-red px-2 py-0.5 text-xs font-medium text-white">
          ▲ Emergency Report
        </span>
        <h1 className="mt-2 text-2xl font-bold text-white">Report an Emergency</h1>
        <p className="mt-1 text-gray-400">Provide as much detail as possible to help responders act quickly.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-white">Incident Type *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-rapid-border bg-rapid-card px-4 py-2.5 text-white focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              required
            >
              <option value="">Select incident type</option>
              {incidentTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">Severity Level *</label>
            <div className="grid grid-cols-2 gap-2">
              {severityLevels.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setSeverity(s.value)}
                  className={`rounded-lg border p-3 text-left transition-all ${
                    severity === s.value
                      ? 'border-rapid-red bg-rapid-red/10'
                      : 'border-rapid-border bg-rapid-card hover:border-gray-500'
                  }`}
                >
                  <span className="block font-semibold text-white">{s.value}</span>
                  <span className="mt-0.5 block text-xs text-gray-400">{s.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-white">Location *</label>
            <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">Enter the location where the incident is. Search for a place and select it to show on the map.</p>
            <form onSubmit={handleSearchLocation} className="mb-2 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={placeQuery}
                  onChange={(e) => setPlaceQuery(e.target.value)}
                  placeholder="Search for a place or address"
                  className="w-full rounded-xl border border-rapid-border bg-white py-3 pl-10 pr-4 text-gray-900 shadow-lg placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
                />
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 z-20 mt-1 max-h-52 overflow-y-auto rounded-b-xl border border-t-0 border-rapid-border bg-rapid-card shadow-xl">
                    {suggestions.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSelectSuggestion(s)}
                        className="block w-full px-4 py-3 text-left text-sm text-gray-200 hover:bg-rapid-border"
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={locationLoading || !placeQuery.trim()}
                className="shrink-0 rounded-lg bg-rapid-red px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rapid-red-hover disabled:opacity-50"
              >
                {locationLoading ? 'Searching…' : 'Show on map'}
              </button>
            </form>
            {location && (
              <p className="mb-2 text-sm text-emerald-400">
                Selected: <span className="font-medium">{location}</span>
              </p>
            )}
            {locationError && (
              <p className="mb-2 text-sm text-red-400">{locationError}</p>
            )}
            <div className="mt-3 h-64 w-full overflow-hidden rounded-2xl border border-rapid-border bg-rapid-card shadow-inner">
              {mapCenter ? (
                <iframe
                  title="Report location"
                  src={getMapEmbedUrl(mapCenter.lat, mapCenter.lng)}
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="text-center text-gray-500">
                  <MapPin className="mx-auto h-10 w-10 text-rapid-red/50" />
                  <p className="mt-2 text-sm">Search a place or use “Use my current location” to show the map</p>
                </div>
              )}
            </div>
            <input
              type="hidden"
              name="location"
              value={location}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-white">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the emergency in detail..."
              rows={4}
              className="w-full rounded-lg border border-rapid-border bg-rapid-card px-4 py-2.5 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-white">Photos / Evidence</label>
            <p className="mb-2 text-xs text-gray-500">Choose from device or take a photo (JPG, PNG, MP4 up to 10MB — max 10 files)</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rapid-border"
              >
                <ImagePlus className="h-5 w-5" />
                Choose from device
              </button>
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-rapid-border bg-rapid-card px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rapid-border"
              >
                <Camera className="h-5 w-5" />
                Take photo
              </button>
            </div>
            {attachments.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {attachments.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="relative rounded-lg border border-rapid-border bg-rapid-card overflow-hidden"
                  >
                    {file.type.startsWith('image/') && previewUrlsRef.current[index] ? (
                      <img
                        src={previewUrlsRef.current[index]}
                        alt=""
                        className="h-24 w-24 object-cover"
                      />
                    ) : file.type.startsWith('video/') ? (
                      <div className="flex h-24 w-24 items-center justify-center bg-rapid-dark">
                        <span className="text-xs text-gray-400 truncate px-2">{file.name}</span>
                      </div>
                    ) : (
                      <div className="flex h-24 w-24 items-center justify-center bg-rapid-dark">
                        <span className="text-xs text-gray-400 truncate px-2">{file.name}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="absolute top-1 right-1 rounded-full bg-red-600 p-1 text-white hover:bg-red-500"
                      aria-label="Remove"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-white">Contact Information (Optional)</label>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="rounded-lg border border-rapid-border bg-rapid-card px-4 py-2.5 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number"
                className="rounded-lg border border-rapid-border bg-rapid-card px-4 py-2.5 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-white">Witness information (Optional)</label>
            <p className="mb-2 text-xs text-gray-500">If someone witnessed this incident and can provide more details</p>
            <div className="space-y-2 rounded-lg border border-rapid-border bg-rapid-card p-3">
              <input
                type="text"
                placeholder="Witness name"
                className="w-full rounded-lg border border-rapid-border bg-rapid-dark px-4 py-2 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              />
              <input
                type="tel"
                placeholder="Witness phone"
                className="w-full rounded-lg border border-rapid-border bg-rapid-dark px-4 py-2 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              />
              <textarea
                placeholder="Witness notes or contact preference"
                rows={2}
                className="w-full rounded-lg border border-rapid-border bg-rapid-dark px-4 py-2 text-white placeholder-gray-500 focus:border-rapid-red focus:outline-none focus:ring-1 focus:ring-rapid-red"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-rapid-border text-rapid-red focus:ring-rapid-red"
              />
              <span className="text-sm text-gray-300">Submit anonymously</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={confirm}
                onChange={(e) => setConfirm(e.target.checked)}
                className="h-4 w-4 rounded border-rapid-border text-rapid-red focus:ring-rapid-red"
                required
              />
              <span className="text-sm text-gray-300">I acknowledge the terms of use and confirm the information provided is accurate to the best of my knowledge *</span>
            </label>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-rapid-red py-3 font-semibold text-white transition-colors hover:bg-rapid-red-hover"
          >
            <AlertTriangle className="h-5 w-5" />
            Submit Emergency Report
          </button>
        </form>
      </main>
      <AppFooter showLogo={false} compact />
    </div>
  )
}
