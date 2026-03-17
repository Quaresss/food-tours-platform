<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-2">{{ $t('organizer.tourAnalytics') }}</h1>
    <p v-if="tour" class="text-muted-foreground mb-8">{{ tour.title }}</p>
    <p v-else class="text-muted-foreground mb-8">{{ $t('organizer.tourNotFound') }}</p>
    <div v-if="tour" class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="border rounded-lg p-6">
        <h3 class="text-sm text-muted-foreground mb-1">{{ $t('organizer.bookingsCount') }}</h3>
        <p class="text-2xl font-bold">{{ tourBookings.length }}</p>
      </div>
      <div class="border rounded-lg p-6">
        <h3 class="text-sm text-muted-foreground mb-1">{{ $t('organizer.revenue') }}</h3>
        <p class="text-2xl font-bold">{{ revenue.toLocaleString('ru-RU') }} ₽</p>
      </div>
    </div>
    <RouterLink to="/organizer/my-tours" class="inline-block mt-6 text-primary hover:underline">{{ $t('organizer.backToMyTours') }}</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const id = route.params.id as string
const store = useAppStore()

const tour = computed(() => store.getTourById(id!))
const tourBookings = computed(() => store.bookings.filter((b) => b.tourId === id))
const revenue = computed(() =>
  tourBookings.value.filter((b) => b.status === 'confirmed' || b.status === 'completed').reduce((sum, b) => sum + b.totalPrice, 0)
)
</script>
