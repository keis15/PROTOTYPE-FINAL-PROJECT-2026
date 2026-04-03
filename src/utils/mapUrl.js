/**
 * Map URL helpers for a Google Maps–style experience.
 * Set VITE_GOOGLE_MAPS_API_KEY in .env to use Google Maps embed; otherwise OpenStreetMap is used.
 */

const GOOGLE_MAPS_KEY = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GOOGLE_MAPS_API_KEY

function getBboxFromCenter(lat, lng, zoomLevel = 14) {
  const delta = zoomLevel >= 17 ? 0.002 : zoomLevel >= 15 ? 0.005 : zoomLevel >= 13 ? 0.015 : 0.03
  return [lng - delta, lat - delta, lng + delta, lat + delta].join(',')
}

export function getMapEmbedUrl(lat, lng, options = {}) {
  const { zoom = 15 } = options
  if (GOOGLE_MAPS_KEY && lat != null && lng != null) {
    return `https://www.google.com/maps/embed/v1/view?key=${GOOGLE_MAPS_KEY}&center=${lat},${lng}&zoom=${zoom}`
  }
  const bbox = getBboxFromCenter(lat, lng, zoom)
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`
}

export function useGoogleMaps() {
  return !!GOOGLE_MAPS_KEY
}

/** Reverse geocode: get display address from lat/lng (Nominatim) */
export async function reverseGeocode(lat, lng) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
    { headers: { 'Accept-Language': 'en' } }
  )
  const data = await res.json()
  return data?.display_name || null
}
