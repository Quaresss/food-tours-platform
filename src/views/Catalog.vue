<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto px-4 py-8">
      <div class="mb-8">
        <h1 class="text-3xl md:text-4xl font-bold mb-2">{{ $t('catalog.title') }}</h1>
        <p class="text-muted-foreground">
          {{ $t('catalog.showing') }} {{ sortedTours.length }} {{ sortedTours.length === 1 ? $t('catalog.tour') : $t('catalog.tours') }}
          {{ filters.city ? ` ${$t('catalog.in')} ${filters.city}` : '' }}
        </p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <aside class="hidden lg:block w-64 flex-shrink-0">
          <div class="sticky top-24 space-y-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="font-semibold flex items-center gap-2">
                <Icon icon="ph:funnel" class="h-4 w-4" /> {{ $t('catalog.filters') }}
              </h2>
              <span v-if="activeFilterCount > 0" class="px-2 py-0.5 rounded text-xs bg-secondary/20">{{ activeFilterCount }}</span>
            </div>
            <div>
              <label class="text-sm font-medium block mb-2">{{ $t('catalog.city') }}</label>
              <input
                v-model="filters.city"
                type="text"
                :placeholder="$t('catalog.cityPlaceholder')"
                class="w-full px-3 py-2 rounded-md border border-border"
              />
            </div>
            <div>
              <label class="text-sm font-medium block mb-2">{{ $t('catalog.priceRange') }}</label>
              <div class="flex justify-between text-sm text-muted-foreground mb-2">
                <span>{{ filters.priceMin }} ₽</span>
                <span>{{ filters.priceMax }} ₽</span>
              </div>
              <input
                type="range"
                min="0"
                max="10000"
                class="w-full"
                :value="Math.min(filters.priceMax ?? 10000, 10000)"
                @input="filters.priceMax = Number(($event.target as HTMLInputElement).value)"
              />
            </div>
            <div>
              <label class="text-sm font-medium block mb-2">Cuisine</label>
              <div class="space-y-2">
                <label v-for="cuisine in CUISINE_OPTIONS" :key="cuisine" class="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    :checked="filters.cuisine?.includes(cuisine)"
                    @change="handleCuisineToggle(cuisine)"
                  />
                  <span class="text-sm">{{ $t(`cuisine.${cuisine}`) }}</span>
                </label>
              </div>
            </div>
            <div>
              <label class="text-sm font-medium block mb-2">{{ $t('catalog.minRating') }}</label>
              <select
                v-model="filters.minRating"
                class="w-full px-3 py-2 rounded-md border border-border"
              >
                <option :value="undefined">{{ $t('catalog.any') }}</option>
                <option :value="4.5">4.5+</option>
                <option :value="4">4.0+</option>
                <option :value="3.5">3.5+</option>
              </select>
            </div>
            <button class="w-full py-2 border rounded-md flex items-center justify-center gap-2" @click="clearFilters">
              <Icon icon="ph:x" class="h-4 w-4" /> {{ $t('catalog.clearFilters') }}
            </button>
          </div>
        </aside>

        <div class="flex-1">
          <div class="flex items-center gap-3 mb-6 lg:hidden">
            <button class="flex-1 py-2 border rounded-md flex items-center justify-center gap-2" @click="filterSheetOpen = true">
              <Icon icon="ph:sliders-horizontal" class="h-4 w-4" /> {{ $t('catalog.filters') }}
              <span v-if="activeFilterCount > 0" class="px-2 py-0.5 rounded text-xs bg-secondary/20">{{ activeFilterCount }}</span>
            </button>
            <select v-model="sortBy" class="flex-1 px-3 py-2 rounded-md border border-border">
              <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">{{ $t(opt.labelKey) }}</option>
            </select>
          </div>

          <div class="hidden lg:flex items-center justify-between mb-6">
            <button v-if="activeFilterCount > 0" class="text-sm text-primary hover:underline flex items-center gap-2" @click="clearFilters">
              <Icon icon="ph:x" class="h-4 w-4" /> {{ $t('catalog.clearAll') }}
            </button>
            <div class="flex items-center gap-2 ml-auto">
              <span class="text-sm text-muted-foreground">{{ $t('catalog.sortBy') }}</span>
              <select v-model="sortBy" class="w-48 px-3 py-2 rounded-md border border-border">
                <option v-for="opt in SORT_OPTIONS" :key="opt.value" :value="opt.value">{{ $t(opt.labelKey) }}</option>
              </select>
            </div>
          </div>

          <div v-if="sortedTours.length > 0" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <TourCard v-for="tour in sortedTours" :key="tour.id" :tour="tour" />
          </div>
          <div v-else class="text-center py-16">
            <p class="text-muted-foreground mb-4">{{ $t('catalog.noTours') }}</p>
            <button class="py-2 px-4 border rounded-md" @click="clearFilters">{{ $t('catalog.clearFilters') }}</button>
          </div>
        </div>
      </div>

      <!-- Mobile filter sheet -->
      <div v-if="filterSheetOpen" class="lg:hidden fixed inset-0 z-50 bg-black/50" @click="filterSheetOpen = false">
        <div class="absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto bg-card rounded-t-xl p-6" @click.stop>
          <h3 class="font-semibold mb-4">Filters</h3>
          <div class="space-y-4">
            <div>
              <label class="text-sm font-medium block mb-2">City</label>
              <input v-model="filters.city" type="text" class="w-full px-3 py-2 rounded-md border" />
            </div>
            <div>
              <label class="text-sm font-medium block mb-2">Cuisine</label>
              <div class="space-y-2">
                <label v-for="cuisine in CUISINE_OPTIONS" :key="cuisine" class="flex items-center gap-2">
                  <input type="checkbox" :checked="filters.cuisine?.includes(cuisine)" @change="handleCuisineToggle(cuisine)" />
                  <span>{{ $t(`cuisine.${cuisine}`) }}</span>
                </label>
              </div>
            </div>
            <button class="w-full py-2 bg-primary text-primary-foreground rounded-md" @click="filterSheetOpen = false">{{ $t('catalog.apply') }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import TourCard from '@/components/TourCard.vue'
import { useAppStore } from '@/stores/app'
import type { SearchFilters, CuisineType } from '@/types'

const route = useRoute()
const store = useAppStore()
const filterSheetOpen = ref(false)

const SORT_OPTIONS = [
  { value: 'rating', labelKey: 'catalog.highestRated' },
  { value: 'price_asc', labelKey: 'catalog.priceLowHigh' },
  { value: 'price_desc', labelKey: 'catalog.priceHighLow' },
  { value: 'duration_asc', labelKey: 'catalog.shortestDuration' },
  { value: 'duration_desc', labelKey: 'catalog.longestDuration' },
]

const CUISINE_OPTIONS: CuisineType[] = ['russian', 'european', 'caucasian', 'georgian', 'uzbek', 'asian', 'street_food', 'bakery', 'seafood', 'fusion', 'local']

const filters = ref<SearchFilters>({
  city: (Array.isArray(route.query.city) ? route.query.city[0] : route.query.city) ?? '',
  priceMin: 0,
  priceMax: 10000,
  durationMin: 0,
  durationMax: 8,
  cuisine: [],
  minRating: undefined,
})

const sortBy = ref('rating')

watch(() => route.query.city, (city) => {
  const val = Array.isArray(city) ? city[0] : city
  filters.value.city = val ?? ''
})

const filteredTours = computed(() => store.searchTours(filters.value))

const sortedTours = computed(() => {
  const tours = [...filteredTours.value]
  switch (sortBy.value) {
    case 'price_asc': return tours.sort((a, b) => a.price - b.price)
    case 'price_desc': return tours.sort((a, b) => b.price - a.price)
    case 'duration_asc': return tours.sort((a, b) => a.duration - b.duration)
    case 'duration_desc': return tours.sort((a, b) => b.duration - a.duration)
    case 'rating': return tours.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    default: return tours
  }
})

const activeFilterCount = computed(
  () => (filters.value.city ? 1 : 0) + (filters.value.cuisine?.length || 0) + (filters.value.minRating ? 1 : 0)
)

const handleCuisineToggle = (cuisine: CuisineType) => {
  const arr = filters.value.cuisine || []
  if (arr.includes(cuisine)) {
    filters.value.cuisine = arr.filter((c) => c !== cuisine)
  } else {
    filters.value.cuisine = [...arr, cuisine]
  }
}

const clearFilters = () => {
  filters.value = {
    city: '',
    priceMin: 0,
    priceMax: 10000,
    durationMin: 0,
    durationMax: 8,
    cuisine: [],
    minRating: undefined,
  }
}
</script>
