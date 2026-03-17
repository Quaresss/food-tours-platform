<template>
  <form class="space-y-8" @submit.prevent="handleSubmit">
    <!-- Basic info -->
    <section class="space-y-4">
      <h2 class="text-xl font-semibold">{{ $t('organizer.formBasicInfo') }}</h2>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('organizer.formTitle') }}</label>
        <input
          v-model="form.title"
          type="text"
          required
          class="w-full px-3 py-2 rounded-md border border-border"
          :placeholder="$t('organizer.formTitle')"
        />
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('organizer.formDescription') }}</label>
        <textarea
          v-model="form.description"
          rows="4"
          required
          class="w-full px-3 py-2 rounded-md border border-border"
          :placeholder="$t('organizer.formDescription')"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2">{{ $t('organizer.formCity') }}</label>
          <select
            v-model="form.city"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          >
            <option value="">{{ $t('catalog.cityPlaceholder') }}</option>
            <option v-for="city in RUSSIAN_CITIES" :key="city" :value="city">{{ city }}</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">{{ $t('organizer.formDuration') }}</label>
          <input
            v-model.number="form.duration"
            type="number"
            step="0.5"
            min="0.5"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium mb-2">{{ $t('organizer.formPrice') }}</label>
          <input
            v-model.number="form.price"
            type="number"
            min="0"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">{{ $t('organizer.formMinGuests') }}</label>
          <input
            v-model.number="form.minGuests"
            type="number"
            min="1"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">{{ $t('organizer.formMaxGuests') }}</label>
          <input
            v-model.number="form.maxGuests"
            type="number"
            min="1"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('organizer.formStatus') }}</label>
        <select v-model="form.status" class="w-full px-3 py-2 rounded-md border border-border">
          <option value="draft">{{ $t('status.draft') }}</option>
          <option value="active">{{ $t('status.active') }}</option>
          <option value="archived">{{ $t('status.archived') }}</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('organizer.formCuisine') }}</label>
        <div class="flex flex-wrap gap-3">
          <label v-for="opt in CUISINE_OPTIONS" :key="opt.value" class="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              :value="opt.value"
              :checked="form.cuisine.includes(opt.value)"
              @change="toggleCuisine(opt.value)"
            />
            <span class="text-sm">{{ $t(opt.labelKey) }}</span>
          </label>
        </div>
      </div>
    </section>

    <!-- Highlights & Included -->
    <section class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('organizer.formHighlights') }}</label>
        <textarea
          v-model="highlightsInput"
          rows="3"
          class="w-full px-3 py-2 rounded-md border border-border"
          :placeholder="$t('organizer.formHighlightsPlaceholder')"
        />
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('organizer.formIncluded') }}</label>
        <textarea
          v-model="includedInput"
          rows="3"
          class="w-full px-3 py-2 rounded-md border border-border"
          :placeholder="$t('organizer.formIncludedPlaceholder')"
        />
      </div>
    </section>

    <!-- Stops -->
    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold">{{ $t('organizer.formStops') }}</h2>
        <button
          type="button"
          class="px-4 py-2 rounded-md border border-border hover:bg-muted"
          @click="addStop"
        >
          {{ $t('organizer.formAddStop') }}
        </button>
      </div>
      <div v-for="(stop, i) in form.stops" :key="stop.id" class="border rounded-lg p-4 space-y-3">
        <div class="flex justify-between">
          <span class="font-medium">{{ $t('organizer.formStopName') }} {{ i + 1 }}</span>
          <button
            type="button"
            class="text-destructive hover:underline text-sm"
            @click="removeStop(i)"
          >
            {{ $t('organizer.formRemove') }}
          </button>
        </div>
        <input
          v-model="stop.name"
          type="text"
          required
          class="w-full px-3 py-2 rounded-md border border-border"
          :placeholder="$t('organizer.formStopName')"
        />
        <input
          v-model="stop.description"
          type="text"
          class="w-full px-3 py-2 rounded-md border border-border"
          :placeholder="$t('organizer.formStopDesc')"
        />
        <div>
          <label class="block text-xs font-medium mb-1 text-muted-foreground">{{ $t('organizer.formStopAddress') }}</label>
          <AddressAutocomplete
            :model-value="stop.address"
            :city="form.city"
            :placeholder="$t('organizer.formAddressPlaceholder')"
            @update:model-value="stop.address = $event"
            @select="(s) => { stop.address = s.address; stop.lat = s.lat; stop.lng = s.lng }"
          />
        </div>
        <div>
          <label class="block text-xs font-medium mb-1 text-muted-foreground">{{ $t('organizer.formCuisine') }}</label>
          <select v-model="stop.cuisine" class="w-full px-3 py-2 rounded-md border border-border">
            <option v-for="opt in CUISINE_OPTIONS" :key="opt.value" :value="opt.value">{{ $t(opt.labelKey) }}</option>
          </select>
        </div>
      </div>
      <div class="mt-6">
        <TourMap :stops="formStopsForMap" />
      </div>
    </section>

    <!-- Slots -->
    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold">{{ $t('organizer.formSlots') }}</h2>
        <button
          type="button"
          class="px-4 py-2 rounded-md border border-border hover:bg-muted"
          @click="addSlot"
        >
          {{ $t('organizer.formAddSlot') }}
        </button>
      </div>
      <div v-for="(slot, i) in form.slots" :key="slot.id" class="border rounded-lg p-4 flex flex-wrap gap-4 items-end">
        <div class="flex-1 min-w-[120px]">
          <label class="block text-sm font-medium mb-1">{{ $t('organizer.formSlotDate') }}</label>
          <input
            v-model="slot.date"
            type="date"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
        <div class="w-28">
          <label class="block text-sm font-medium mb-1">{{ $t('organizer.formSlotTime') }}</label>
          <input
            v-model="slot.time"
            type="time"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
        <div class="w-24">
          <label class="block text-sm font-medium mb-1">{{ $t('organizer.formSlotSeats') }}</label>
          <input
            v-model.number="slot.availableSeats"
            type="number"
            min="1"
            required
            class="w-full px-3 py-2 rounded-md border border-border"
          />
        </div>
        <button
          type="button"
          class="px-3 py-2 text-destructive hover:underline text-sm"
          @click="removeSlot(i)"
        >
          {{ $t('organizer.formRemove') }}
        </button>
      </div>
    </section>

    <!-- Actions -->
    <div class="flex gap-4 pt-4">
      <button
        type="submit"
        :disabled="isGeocoding"
        class="px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ isGeocoding ? $t('organizer.formGeocoding') : (isEdit ? $t('organizer.formSave') : $t('organizer.formCreate')) }}
      </button>
      <RouterLink
        to="/organizer/my-tours"
        class="px-6 py-3 rounded-md border border-border hover:bg-muted"
      >
        {{ $t('organizer.backToMyTours') }}
      </RouterLink>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/app'
import { RUSSIAN_CITIES, CUISINE_OPTIONS } from '@/data/constants'
import AddressAutocomplete from './AddressAutocomplete.vue'
import TourMap from './TourMap.vue'
import type { Tour, Restaurant, TimeSlot } from '@/types'

const img = (w: number, h: number, text: string, bg = 'A8543A') =>
  `https://placehold.co/${w}x${h}/${bg}/FAF8F5?text=${encodeURIComponent(text)}`

const props = defineProps<{
  tour?: Tour | null
}>()

const emit = defineEmits<{
  success: []
}>()

const router = useRouter()
const { t } = useI18n()
const store = useAppStore()

const isEdit = computed(() => !!props.tour?.id)
const isGeocoding = ref(false)

const form = ref({
  title: '',
  description: '',
  city: '',
  duration: 2.5,
  price: 3000,
  maxGuests: 12,
  minGuests: 2,
  status: 'draft' as 'draft' | 'active' | 'archived',
  cuisine: [] as string[],
  highlights: [] as string[],
  included: [] as string[],
  stops: [] as { id: string; name: string; description: string; address: string; cuisine: import('@/types').CuisineType; lat?: number; lng?: number }[],
  slots: [] as { id: string; date: string; time: string; availableSeats: number; reservedSeats: number; bookedSeats: number }[],
  images: [] as string[],
})

const formStopsForMap = computed(() =>
  form.value.stops
    .filter((s) => s.name && s.lat != null && s.lng != null)
    .map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
      address: s.address,
      cuisine: s.cuisine,
      lat: s.lat,
      lng: s.lng,
    }))
)

function toggleCuisine(c: string) {
  const arr = form.value.cuisine
  if (arr.includes(c)) form.value.cuisine = arr.filter((x) => x !== c)
  else form.value.cuisine = [...arr, c]
}

const highlightsInput = computed({
  get: () => form.value.highlights.join('\n'),
  set: (v: string) => {
    form.value.highlights = v.split('\n').map((s) => s.trim()).filter(Boolean)
  },
})

const includedInput = computed({
  get: () => form.value.included.join('\n'),
  set: (v: string) => {
    form.value.included = v.split('\n').map((s) => s.trim()).filter(Boolean)
  },
})

function addStop() {
  form.value.stops.push({
    id: `stop-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: '',
    description: '',
    address: '',
    cuisine: 'local',
  })
}

function removeStop(i: number) {
  form.value.stops.splice(i, 1)
}

function addSlot() {
  form.value.slots.push({
    id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: new Date().toISOString().slice(0, 10),
    time: '10:00',
    availableSeats: form.value.maxGuests,
    reservedSeats: 0,
    bookedSeats: 0,
  })
}

function removeSlot(i: number) {
  form.value.slots.splice(i, 1)
}

function initFromTour(tour: Tour) {
  form.value = {
    title: tour.title,
    description: tour.description,
    city: tour.city,
    duration: tour.duration,
    price: tour.price,
    maxGuests: tour.maxGuests,
    minGuests: tour.minGuests,
    status: tour.status,
    cuisine: [...tour.cuisine],
    highlights: [...tour.highlights],
    included: [...tour.included],
    stops: tour.stops.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
      address: s.address,
      cuisine: s.cuisine,
      lat: s.lat,
      lng: s.lng,
    })),
    slots: tour.slots.map((s) => ({
      id: s.id,
      date: s.date,
      time: s.time,
      availableSeats: s.availableSeats,
      reservedSeats: s.reservedSeats,
      bookedSeats: s.bookedSeats,
    })),
    images: [...tour.images],
  }
}

watch(
  () => props.tour,
  (t) => {
    if (t) initFromTour(t)
    else {
      form.value.stops = []
      form.value.slots = []
      addStop()
      addSlot()
    }
  },
  { immediate: true }
)

if (!props.tour) {
  addStop()
  addSlot()
}

async function handleSubmit() {
  const user = store.currentUser
  if (!user || user.role !== 'organizer') return

  const stopsToProcess = form.value.stops.filter((s) => s.name.trim())
  const itemsToGeocode = stopsToProcess
    .map((s, i) => ({ index: i, stop: s }))
    .filter(({ stop }) => stop.address?.trim() && (stop.lat == null || stop.lng == null))

  if (itemsToGeocode.length > 0) {
    isGeocoding.value = true
    try {
      const { geocodeAddresses } = await import('@/utils/geocode')
      const items = stopsToProcess.map((s) => ({ address: s.address, city: form.value.city }))
      const coords = await geocodeAddresses(items)
      coords.forEach((c, i) => {
        if (stopsToProcess[i]) {
          stopsToProcess[i].lat = c.lat
          stopsToProcess[i].lng = c.lng
        }
      })
    } finally {
      isGeocoding.value = false
    }
  }

  const stops: Restaurant[] = stopsToProcess.map((s) => ({
    id: s.id,
    name: s.name,
    description: s.description,
    address: s.address,
    cuisine: s.cuisine as Restaurant['cuisine'],
    image: img(800, 600, s.name),
    lat: s.lat,
    lng: s.lng,
  }))

  const slots: TimeSlot[] = form.value.slots
    .filter((s) => s.date && s.time)
    .map((s) => ({
      id: s.id,
      date: s.date,
      time: s.time,
      availableSeats: s.availableSeats,
      reservedSeats: s.reservedSeats ?? 0,
      bookedSeats: s.bookedSeats ?? 0,
    }))

  if (stops.length === 0 || slots.length === 0) {
    alert(t('organizer.formValidationStopsSlots'))
    return
  }

  const cuisine = form.value.cuisine.length
    ? (form.value.cuisine as Tour['cuisine'])
    : (['local'] as Tour['cuisine'])
  const images =
    form.value.images.length > 0
      ? form.value.images
      : [img(1200, 800, form.value.title), img(1200, 800, form.value.city, '8B3A3A')]

  if (isEdit.value && props.tour) {
    const ok = store.updateTour(props.tour.id, {
      title: form.value.title,
      description: form.value.description,
      city: form.value.city,
      duration: form.value.duration,
      price: form.value.price,
      maxGuests: form.value.maxGuests,
      minGuests: form.value.minGuests,
      status: form.value.status,
      cuisine,
      highlights: form.value.highlights,
      included: form.value.included,
      stops,
      slots,
      images,
    })
    if (ok) {
      emit('success')
      router.push('/organizer/my-tours')
    }
  } else {
    const id = store.createTour({
      organizerId: user.id,
      title: form.value.title,
      description: form.value.description,
      city: form.value.city,
      stops,
      duration: form.value.duration,
      price: form.value.price,
      maxGuests: form.value.maxGuests,
      minGuests: form.value.minGuests,
      status: form.value.status,
      cuisine,
      highlights: form.value.highlights,
      included: form.value.included,
      images,
      slots,
    })
    if (id) {
      emit('success')
      router.push('/organizer/my-tours')
    }
  }
}
</script>
