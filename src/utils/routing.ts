/**
 * Routing API. Tries OSRM (free), fallback to OpenRouteService if API key set.
 * Public transport requires Yandex/2GIS API.
 */
export type RouteProfile = 'driving' | 'walking' | 'cycling'

export interface RoutePoint {
  lat: number
  lng: number
}

export interface RouteResult {
  coordinates: [number, number][]
  duration: number
  distance: number
}

function formatDuration(sec: number): string {
  if (sec < 60) return `${Math.round(sec)} сек`
  const min = Math.round(sec / 60)
  if (min < 60) return `${min} мин`
  const h = Math.floor(min / 60)
  const m = min % 60
  return m ? `${h} ч ${m} мин` : `${h} ч`
}

function formatDistance(m: number): string {
  if (m < 1000) return `${Math.round(m)} м`
  return `${(m / 1000).toFixed(1)} км`
}

export function formatRouteInfo(duration: number, distance: number): { time: string; dist: string } {
  return { time: formatDuration(duration), dist: formatDistance(distance) }
}

export async function fetchRoute(
  points: RoutePoint[],
  profile: RouteProfile = 'walking'
): Promise<RouteResult | null> {
  if (points.length < 2) return null

  const orsKey = import.meta.env.VITE_ORS_API_KEY
  if (orsKey) {
    const result = await fetchRouteORS(points, profile, orsKey)
    if (result) return result
  }

  return fetchRouteOSRM(points, profile)
}

async function fetchRouteOSRM(
  points: RoutePoint[],
  profile: RouteProfile
): Promise<RouteResult | null> {
  const coords = points.map((p) => `${p.lng},${p.lat}`).join(';')
  const url = `https://router.project-osrm.org/route/v1/${profile}/${coords}?overview=full&geometries=geojson`

  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'TasteTrail-Food-Tours/1.0' } })
    if (!res.ok) return null

    const data = await res.json()
    if (data.code !== 'Ok' || !data.routes?.[0]) return null

    const r = data.routes[0]
    const coordsList = r.geometry?.coordinates
    if (!coordsList?.length) return null

    const duration = r.duration ?? 0
    const distance = r.distance ?? 0

    return { coordinates: coordsList, duration, distance }
  } catch {
    return null
  }
}

const ORS_PROFILE: Record<RouteProfile, string> = {
  driving: 'driving-car',
  walking: 'foot-walking',
  cycling: 'cycling-regular',
}

async function fetchRouteORS(
  points: RoutePoint[],
  profile: RouteProfile,
  apiKey: string
): Promise<RouteResult | null> {
  const coords = points.map((p) => [p.lng, p.lat])
  const profileSlug = ORS_PROFILE[profile]
  try {
    const res = await fetch(
      `https://api.openrouteservice.org/v2/directions/${profileSlug}/geojson`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: apiKey,
        },
        body: JSON.stringify({ coordinates: coords }),
      }
    )
    if (!res.ok) return null

    const data = await res.json()
    const coordsList = data.features?.[0]?.geometry?.coordinates
    if (!coordsList?.length) return null

    let duration = 0
    let distance = 0
    for (const seg of data.features[0].properties?.segments || []) {
      duration += seg.duration ?? 0
      distance += seg.distance ?? 0
    }

    return { coordinates: coordsList, duration, distance }
  } catch {
    return null
  }
}
