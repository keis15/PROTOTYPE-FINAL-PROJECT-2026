import React, { useState, useEffect } from 'react'
import { Flame, Building2, Shield, Search } from 'lucide-react'
import { DashboardLayout } from '../../components/layout/DashboardLayout'
import { mapIncidents, nearbyResources } from '../../data/incidents'
import { getMapEmbedUrl } from '../../utils/mapUrl'

const KIGALI_CENTER = { lat: -1.9536, lng: 30.0606 }

function markerColor(severity) {
  switch (severity) {
    case 'CRITICAL':
    case 'HIGH':
      return '#dc2626'
    case 'MEDIUM':
      return '#f59e0b'
    case 'LOW':
    default:
      return '#10b981'
  }
}

function MapSidebar({ selectedId, setSelectedId, mapTab, setMapTab }) {
  const selected = mapIncidents.find((i) => i.id === selectedId)
  return (
    <aside className="w-full rounded-xl border border-gray-200 bg-white lg:w-80 dark:border-rapid-border dark:bg-rapid-sidebar">
      <div className="flex border-b border-gray-200 dark:border-rapid-border">
        {['Incidents', 'Heatmap', 'Resources'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setMapTab(tab)}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              mapTab === tab ? 'border-b-2 border-rapid-red text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 dark:hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="max-h-[calc(100vh-14rem)] space-y-4 overflow-y-auto p-4">
        {mapTab === 'Heatmap' && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-rapid-border dark:bg-rapid-card">
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Incident density heat map</h4>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Heat map overlay showing incident density by area. Enable from map layers (placeholder).</p>
          </div>
        )}
        {mapTab === 'Incidents' && (
          <>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-rapid-border dark:bg-rapid-card">
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Distance & ETA</h4>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">From current position to selected incident: — (calculator placeholder).</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-rapid-border dark:bg-rapid-card">
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Selected Incident</h4>
          {selected && (
            <div className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
              <p><span className="text-gray-500">ID:</span> {selected.id}</p>
              <p><span className="text-gray-500">Type:</span> {selected.type}</p>
              <p><span className="text-gray-500">Location:</span> {selected.location}</p>
              <p>
                <span className="text-gray-500">Severity:</span>{' '}
                <span className="rounded bg-red-600 px-1.5 py-0.5 text-xs text-white">{selected.severity}</span>
              </p>
              <p><span className="text-gray-500">Reported:</span> {selected.reported}</p>
              {selected.description && (
                <div className="mt-2 rounded border border-gray-200 bg-white p-2 dark:border-rapid-border dark:bg-rapid-dark/50">
                  <p className="text-gray-500 text-xs">Description</p>
                  <p className="text-gray-700 text-xs mt-0.5 dark:text-gray-300">{selected.description}</p>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-rapid-border dark:bg-rapid-card">
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Nearby Resources</h4>
          <ul className="mt-2 space-y-2">
            {nearbyResources.map((r) => (
              <li key={r.name} className="flex items-center gap-2 text-sm">
                {r.icon === 'hospital' && <Building2 className="h-4 w-4 text-gray-500" />}
                {r.icon === 'fire' && <Flame className="h-4 w-4 text-gray-500" />}
                {r.icon === 'shield' && <Shield className="h-4 w-4 text-gray-500" />}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{r.name}</p>
                  <p className="text-xs text-gray-500">{r.type} · {r.distance}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-rapid-border dark:bg-rapid-card">
          <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Incidents ({mapIncidents.length})</h4>
          <ul className="mt-2 space-y-1">
            {mapIncidents.map((inc) => (
              <li
                key={inc.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedId(inc.id)}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedId(inc.id)}
                className={`cursor-pointer rounded px-2 py-1.5 text-sm transition-colors ${
                  selectedId === inc.id ? 'border-l-2 border-rapid-red bg-rapid-red/10 text-gray-900 dark:text-white' : 'text-gray-700 hover:bg-gray-100 dark:hover:bg-rapid-border/50'
                }`}
              >
                <span className="text-gray-900 dark:text-white">{inc.type}, {inc.location}</span>
                <span
                  className="ml-1 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: markerColor(inc.severity) }}
                />
              </li>
            ))}
          </ul>
        </div>
          </>
        )}
        {mapTab === 'Resources' && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-rapid-border dark:bg-rapid-card">
            <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Nearby Resources</h4>
            <ul className="mt-2 space-y-2">
              {nearbyResources.map((r) => (
                <li key={r.name} className="flex items-center gap-2 text-sm">
                  {r.icon === 'hospital' && <Building2 className="h-4 w-4 text-gray-500" />}
                  {r.icon === 'fire' && <Flame className="h-4 w-4 text-gray-500" />}
                  {r.icon === 'shield' && <Shield className="h-4 w-4 text-gray-500" />}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.type} · {r.distance}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  )
}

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

export function Map() {
  const [selectedId, setSelectedId] = useState(mapIncidents[0]?.id)
  const [mapTab, setMapTab] = useState('Incidents')
  const [placeQuery, setPlaceQuery] = useState('')
  const [searchCenter, setSearchCenter] = useState(null)
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [suggestions, setSuggestions] = useState([])

  // Autocomplete: suggest areas while typing
  useEffect(() => {
    let cancelled = false
    if (!placeQuery || placeQuery.trim().length < 3) {
      setSuggestions([])
      return
    }
    const run = async () => {
      try {
        const q = encodeURIComponent(placeQuery.trim())
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=5`,
          { headers: { 'Accept-Language': 'en' } }
        )
        const data = await res.json()
        if (cancelled) return
        const items = (data || []).map((d) => ({
          id: d.place_id,
          name: d.display_name,
          lat: parseFloat(d.lat),
          lng: parseFloat(d.lon),
        }))
        setSuggestions(items)
      } catch {
        // ignore autocomplete errors, user can still submit search
      }
    }
    const timer = setTimeout(run, 400)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [placeQuery])

  const handleSearchPlace = async (e) => {
    e.preventDefault()
    if (!placeQuery.trim()) return
    setSearchError('')
    setSuggestions([])
    setSearchLoading(true)
    try {
      const result = await geocodePlace(placeQuery)
      if (result) {
        setSearchCenter({ lat: result.lat, lng: result.lng })
        setPlaceQuery('')
        setSuggestions([])
      } else {
        setSearchError('Place not found. Try a different name or address.')
      }
    } catch {
      setSearchError('Search failed. Please try again.')
    } finally {
      setSearchLoading(false)
    }
  }

  const handleSelectSuggestion = (sugg) => {
    setSearchCenter({ lat: sugg.lat, lng: sugg.lng })
    setPlaceQuery('')
    setSuggestions([])
    setSearchError('')
  }

  const center = searchCenter || KIGALI_CENTER
  const mapLabel = searchCenter ? 'Searched location' : 'Kigali, Rwanda (default). Search to view another area.'

  return (
    <DashboardLayout
      title="Incident Map"
      subtitle={`${mapLabel} — Click an incident for details`}
    >
      <div className="flex h-[calc(100vh-8rem)] flex-col gap-4 lg:flex-row">
        <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-rapid-border dark:bg-rapid-card">
          <div className="flex shrink-0 flex-col gap-2 border-b border-gray-200 px-4 py-3 dark:border-rapid-border sm:flex-row sm:items-center sm:justify-between">
            <form onSubmit={handleSearchPlace} className="flex flex-1 gap-2">
              <div className="relative flex-1">
                <div className="relative rounded-xl bg-white shadow-lg">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={placeQuery}
                    onChange={(e) => setPlaceQuery(e.target.value)}
                    placeholder="Search for a place or address"
                    className="w-full rounded-xl py-3 pl-12 pr-4 text-gray-900 placeholder-gray-400 focus:outline-none"
                  />
                </div>
                {suggestions.length > 0 && (
                  <div className="absolute z-20 mt-1 w-full max-h-56 overflow-y-auto rounded-b-xl border border-t-0 border-gray-200 bg-white text-sm shadow-xl">
                    {suggestions.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSelectSuggestion(s)}
                        className="block w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-100"
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                type="submit"
                disabled={searchLoading || !placeQuery.trim()}
                className="shrink-0 rounded-lg bg-rapid-red px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rapid-red-hover disabled:opacity-50"
              >
                {searchLoading ? 'Searching…' : 'Show on map'}
              </button>
            </form>
            <a
              href={`https://www.openstreetmap.org/#map=14/${center.lat}/${center.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-rapid-red hover:underline sm:ml-2"
            >
              Open in OSM →
            </a>
          </div>
          {searchError && (
            <div className="mx-4 mb-1 rounded bg-red-500/20 px-3 py-1.5 text-xs text-red-300">
              {searchError}
            </div>
          )}
          <div className="relative min-h-[400px] flex-1 bg-gray-100">
            <iframe
              title="Incident map"
              src={getMapEmbedUrl(center.lat, center.lng)}
              className="absolute inset-0 h-full w-full rounded-b-2xl border-0"
              allowFullScreen
            />
            <div className="absolute bottom-6 left-6 z-[1000] rounded-lg border border-gray-200 bg-white/95 p-2 backdrop-blur dark:border-rapid-border dark:bg-rapid-card/95">
              <p className="mb-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">Legend</p>
              <div className="flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" /> Critical
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Medium
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Low
                </span>
              </div>
            </div>
          </div>
        </div>
        <MapSidebar selectedId={selectedId} setSelectedId={setSelectedId} mapTab={mapTab} setMapTab={setMapTab} />
      </div>
    </DashboardLayout>
  )
}
