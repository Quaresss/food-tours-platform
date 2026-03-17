<template>
  <div>
    <section class="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 pt-16 pb-24 md:pt-24 md:pb-32">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight font-logo">
            {{ $t('home.title') }}
            <br />
            <span class="text-primary">{{ $t('home.titleHighlight') }}</span>
          </h1>
          <p class="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {{ $t('home.subtitle') }}
          </p>
          <form @submit.prevent="handleSearch" class="max-w-xl mx-auto">
            <div class="flex gap-2">
              <div class="relative flex-1">
                <Icon icon="ph:magnifying-glass" class="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  v-model="searchCity"
                  type="text"
                  :placeholder="$t('home.searchPlaceholder')"
                  class="w-full h-12 pl-10 pr-4 rounded-md border border-border bg-card"
                />
              </div>
              <button type="submit" class="h-12 px-8 rounded-md bg-primary text-primary-foreground font-medium">{{ $t('home.search') }}</button>
            </div>
            <div class="mt-6 flex flex-wrap justify-center gap-2">
              <span class="text-sm text-muted-foreground">{{ $t('home.popular') }}</span>
              <button
                v-for="city in ['Москва', 'Санкт-Петербург', 'Казань', 'Сочи']"
                :key="city"
                type="button"
                class="text-sm text-primary hover:underline"
                @click="router.push(`/catalog?city=${city}`)"
              >
                {{ city }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-3">{{ $t('home.popularDestinations') }}</h2>
            <p class="text-muted-foreground">{{ $t('home.exploreCities') }}</p>
          </div>
          <button class="hidden md:flex items-center text-primary hover:underline" @click="router.push('/cities')">
            {{ $t('home.viewAllCities') }}
            <Icon icon="ph:arrow-right" class="ml-2 h-4 w-4" />
          </button>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <button
            v-for="city in FEATURED_CITIES"
            :key="city.name"
            type="button"
            class="group relative aspect-square rounded-lg overflow-hidden hover:shadow-lg transition-all"
            @click="router.push(`/city/${city.name.toLowerCase()}`)"
          >
            <img :src="city.image" :alt="city.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 class="font-semibold mb-1">{{ city.name }}</h3>
              <p class="text-xs text-white/80">{{ city.tourCount }} {{ $t('cities.tours') }}</p>
            </div>
          </button>
        </div>
        <button class="md:hidden w-full mt-6 py-2 border rounded-md" @click="router.push('/cities')">
          {{ $t('home.viewAllCities') }}
          <Icon icon="ph:arrow-right" class="inline ml-2 h-4 w-4" />
        </button>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-muted/30">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-3">{{ $t('home.topRated') }}</h2>
            <p class="text-muted-foreground">{{ $t('home.joinAdventures') }}</p>
          </div>
          <button class="hidden md:flex items-center text-primary hover:underline" @click="router.push('/catalog')">
            {{ $t('home.browseAllTours') }}
            <Icon icon="ph:arrow-right" class="ml-2 h-4 w-4" />
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TourCard v-for="tour in featuredTours" :key="tour.id" :tour="tour" />
        </div>
        <button class="md:hidden w-full mt-6 py-2 border rounded-md" @click="router.push('/catalog')">
          {{ $t('home.browseAllTours') }}
          <Icon icon="ph:arrow-right" class="inline ml-2 h-4 w-4" />
        </button>
      </div>
    </section>

    <section class="py-16 md:py-24">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold mb-3">{{ $t('home.whyChoose') }}</h2>
          <p class="text-muted-foreground max-w-2xl mx-auto">{{ $t('home.whySubtitle') }}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon icon="ph:star" class="h-7 w-7 text-primary" />
            </div>
            <h3 class="font-semibold mb-2">{{ $t('home.expertGuides') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.expertDesc') }}</p>
          </div>
          <div class="text-center">
            <div class="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon icon="ph:users" class="h-7 w-7 text-primary" />
            </div>
            <h3 class="font-semibold mb-2">{{ $t('home.smallGroups') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.smallGroupsDesc') }}</p>
          </div>
          <div class="text-center">
            <div class="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon icon="ph:medal" class="h-7 w-7 text-primary" />
            </div>
            <h3 class="font-semibold mb-2">{{ $t('home.authenticVenues') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.authenticDesc') }}</p>
          </div>
          <div class="text-center">
            <div class="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon icon="ph:shield-check" class="h-7 w-7 text-primary" />
            </div>
            <h3 class="font-semibold mb-2">{{ $t('home.flexibleBooking') }}</h3>
            <p class="text-sm text-muted-foreground">{{ $t('home.flexibleDesc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-24 bg-primary text-primary-foreground">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ $t('home.readyToExplore') }}</h2>
        <p class="text-lg mb-8 opacity-90 max-w-2xl mx-auto">{{ $t('home.readySubtitle') }}</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button class="px-6 py-3 rounded-md bg-primary-foreground text-primary font-medium" @click="router.push('/catalog')">
            {{ $t('home.findYourTour') }}
          </button>
          <button class="px-6 py-3 rounded-md border border-primary-foreground hover:bg-primary-foreground hover:text-primary" @click="router.push('/register')">
            {{ $t('home.signUpFree') }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import TourCard from '@/components/TourCard.vue'
import { useAppStore } from '@/stores/app'
import { FEATURED_CITIES } from '@/data/mock-data'

const router = useRouter()
const store = useAppStore()
const searchCity = ref('')

const featuredTours = computed(() =>
  store.tours
    .filter((t) => t.status === 'active' && t.rating)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3)
)

const handleSearch = () => {
  if (searchCity.value.trim()) {
    router.push(`/catalog?city=${encodeURIComponent(searchCity.value)}`)
  } else {
    router.push('/catalog')
  }
}
</script>
