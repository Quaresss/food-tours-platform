<template>
  <div v-if="hasCoordinates" class="rounded-xl overflow-hidden border border-border">
    <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-card border-b">
      <h2 class="text-xl font-semibold">{{ $t('tour.mapRoute') }}</h2>
      <div v-if="stopsWithCoords.length > 1" class="flex flex-wrap items-center gap-3">
        <div v-if="routeLoading" class="text-sm text-muted-foreground">
          {{ $t('tour.routeLoading') }}
        </div>
        <div v-else-if="routeInfo" class="text-sm text-muted-foreground">
          {{ $t('tour.routeDuration', { time: routeInfo.time }) }} · {{ $t('tour.routeDistance', { dist: routeInfo.dist }) }}
        </div>
        <div class="flex flex-wrap gap-2">
        <button
          v-for="opt in routeOptions"
          :key="opt.value"
          type="button"
          class="px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
          :class="routeType === opt.value ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'"
          :title="opt.value === 'transit' ? $t('tour.routeTransitNote') : ''"
          :disabled="opt.value === 'transit'"
          @click="opt.value !== 'transit' && (routeType = opt.value as RouteProfile)"
        >
          {{ $t(opt.labelKey) }}
        </button>
        </div>
      </div>
    </div>
    <div ref="mapRef" class="h-[350px] md:h-[400px] w-full" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { fetchRoute, formatRouteInfo, type RouteProfile } from '@/utils/routing'
import type { Restaurant } from '@/types'

const props = defineProps<{
  stops: Restaurant[]
}>()

const mapRef = ref<HTMLElement | null>(null)
const routeType = ref<RouteProfile>('walking')
const routeLoading = ref(false)
const routeInfo = ref<{ time: string; dist: string } | null>(null)
let map: L.Map | null = null
let markersLayer: L.LayerGroup | null = null
let polylineLayer: L.Polyline | null = null

const routeOptions: { value: RouteProfile | 'transit'; labelKey: string }[] = [
  { value: 'walking', labelKey: 'tour.routeWalking' },
  { value: 'driving', labelKey: 'tour.routeDriving' },
  { value: 'cycling', labelKey: 'tour.routeCycling' },
  { value: 'transit', labelKey: 'tour.routeTransit' },
]

const stopsWithCoords = computed(() =>
  props.stops.filter((s): s is Restaurant & { lat: number; lng: number } =>
    s.lat != null && s.lng != null
  )
)

const hasCoordinates = computed(() => stopsWithCoords.value.length > 0)

const centerAndZoom = computed(() => {
  const stops = stopsWithCoords.value
  if (stops.length === 0) return { center: [55.75, 37.62] as [number, number], zoom: 13 }
  const lats = stops.map((s) => s.lat!)
  const lngs = stops.map((s) => s.lng!)
  const center: [number, number] = [
    (Math.min(...lats) + Math.max(...lats)) / 2,
    (Math.min(...lngs) + Math.max(...lngs)) / 2,
  ]
  return { center, zoom: 14 }
})

async function drawRoute() {
  if (!map || !markersLayer) return
  if (polylineLayer) {
    map.removeLayer(polylineLayer)
    polylineLayer = null
  }
  routeInfo.value = null

  const stops = stopsWithCoords.value
  if (stops.length < 2) return

  const points = stops.map((s) => ({ lat: s.lat!, lng: s.lng! }))
  routeLoading.value = true
  const result = await fetchRoute(points, routeType.value)
  routeLoading.value = false

  if (result && result.coordinates.length > 0) {
    routeInfo.value = formatRouteInfo(result.duration, result.distance)
    const latLngs = result.coordinates.map((c) => [c[1], c[0]] as L.LatLngExpression)
    polylineLayer = L.polyline(latLngs, {
      color: '#8B2942',
      weight: 5,
      opacity: 0.9,
    }).addTo(map)
  } else {
    const fallbackLatLngs = stops.map((s) => [s.lat!, s.lng!] as L.LatLngExpression)
    polylineLayer = L.polyline(fallbackLatLngs, {
      color: '#8B2942',
      weight: 4,
      opacity: 0.8,
      dashArray: '10, 10',
    }).addTo(map)
  }

  const group = L.featureGroup([
    ...(markersLayer?.getLayers() || []),
    ...(polylineLayer ? [polylineLayer] : []),
  ])
  map.fitBounds(group.getBounds().pad(0.15))
}

function initMap() {
  if (!mapRef.value || !hasCoordinates.value) return

  map = L.map(mapRef.value).setView(centerAndZoom.value.center, centerAndZoom.value.zoom)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
  }).addTo(map)

  markersLayer = L.layerGroup().addTo(map)
  const stops = stopsWithCoords.value

  stops.forEach((stop, i) => {
    const marker = L.marker([stop.lat!, stop.lng!], {
      icon: L.divIcon({
        className: 'tour-marker',
        html: `<span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg">${i + 1}</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      }),
    })
    marker.bindPopup(`
      <div class="min-w-[180px]">
        <strong>${stop.name}</strong>
        <p class="text-sm text-gray-600 mt-1">${stop.description}</p>
        <p class="text-xs text-gray-500 mt-1">${stop.address}</p>
      </div>
    `)
    markersLayer!.addLayer(marker)
  })

  drawRoute()
}

function destroyMap() {
  if (map) {
    map.remove()
    map = null
    markersLayer = null
    polylineLayer = null
  }
}

onMounted(() => {
  initMap()
})

onUnmounted(() => {
  destroyMap()
})

watch(
  () => props.stops,
  () => {
    destroyMap()
    setTimeout(initMap, 0)
  },
  { deep: true }
)

watch(routeType, () => {
  if (map && hasCoordinates.value && stopsWithCoords.value.length > 1) {
    drawRoute()
  }
})
</script>

<style>
.tour-marker {
  background: none !important;
  border: none !important;
}
</style>
