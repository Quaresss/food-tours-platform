/**
 * Geocoding via OpenStreetMap Nominatim (free, no API key).
 * Usage policy: max 1 request per second.
 */
export async function geocodeAddress(
  address: string,
  city?: string
): Promise<{ lat: number; lng: number } | null> {
  const query = city ? `${address}, ${city}` : address
  if (!query.trim()) return null

  try {
    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('q', query)
    url.searchParams.set('format', 'jsonv2')
    url.searchParams.set('limit', '1')

    const res = await fetch(url.toString(), {
      headers: { 'User-Agent': 'TasteTrail-Food-Tours/1.0' },
    })
    if (!res.ok) return null

    const data = await res.json()
    if (!Array.isArray(data) || data.length === 0) return null

    const first = data[0]
    const lat = parseFloat(first.lat)
    const lng = parseFloat(first.lon)
    if (isNaN(lat) || isNaN(lng)) return null

    return { lat, lng }
  } catch {
    return null
  }
}

/** Geocode multiple addresses with 1 req/sec delay (Nominatim policy). */
export async function geocodeAddresses(
  items: { address: string; city?: string }[]
): Promise<Map<number, { lat: number; lng: number }>> {
  const results = new Map<number, { lat: number; lng: number }>()

  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    if (!item.address?.trim()) continue

    const coords = await geocodeAddress(item.address, item.city)
    if (coords) results.set(i, coords)

    const hasMoreWithAddress = items.slice(i + 1).some((x) => x.address?.trim())
    if (hasMoreWithAddress) await new Promise((r) => setTimeout(r, 1100))
  }

  return results
}

export interface AddressSuggestion {
  displayName: string
  address: string
  lat: number
  lng: number
}

/** Search addresses for autocomplete (Russia by default). */
export async function searchAddresses(
  query: string,
  countryCode = 'ru',
  limit = 5
): Promise<AddressSuggestion[]> {
  if (!query || query.length < 3) return []

  try {
    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('q', query)
    url.searchParams.set('format', 'jsonv2')
    url.searchParams.set('limit', String(limit))
    url.searchParams.set('countrycodes', countryCode)

    const res = await fetch(url.toString(), {
      headers: { 'User-Agent': 'TasteTrail-Food-Tours/1.0' },
    })
    if (!res.ok) return []

    const data = await res.json()
    if (!Array.isArray(data)) return []

    return data.map((item: { display_name?: string; lat?: string; lon?: string }) => ({
      displayName: item.display_name || '',
      address: item.display_name || '',
      lat: parseFloat(item.lat || '0'),
      lng: parseFloat(item.lon || '0'),
    }))
  } catch {
    return []
  }
}
