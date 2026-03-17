<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-2">{{ $t('favorites.title') }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('favorites.subtitle') }}</p>

    <div v-if="favoriteTours.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <TourCard v-for="tour in favoriteTours" :key="tour.id" :tour="tour" />
    </div>
    <div v-else class="text-center py-16">
      <p class="text-muted-foreground mb-4">{{ $t('favorites.noFavorites') }}</p>
      <RouterLink to="/catalog" class="text-primary hover:underline">{{ $t('favorites.browseToAdd') }}</RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TourCard from '@/components/TourCard.vue'
import { useAppStore } from '@/stores/app'

const store = useAppStore()

const favoriteIds = computed(() =>
  store.currentUser ? store.favorites.filter((f) => f.userId === store.currentUser!.id).map((f) => f.tourId) : []
)
const favoriteTours = computed(() => store.tours.filter((t) => favoriteIds.value.includes(t.id)))
</script>
