<template>
  <div class="container mx-auto px-4 py-12">
    <h1 class="text-3xl md:text-4xl font-bold mb-2">{{ cityName }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('cityDetail.toursIn') }} {{ cityName }}</p>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <TourCard v-for="tour in cityTours" :key="tour.id" :tour="tour" />
    </div>
    <p v-if="cityTours.length === 0" class="text-center text-muted-foreground py-12">{{ $t('cityDetail.noTours') }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TourCard from '@/components/TourCard.vue'
import { useAppStore } from '@/stores/app'

const cityName = useRoute().params.cityName as string
const store = useAppStore()

const cityTours = computed(() =>
  store.tours.filter(
    (t) => t.status === 'active' && t.city.toLowerCase() === cityName?.toLowerCase()
  )
)
</script>
