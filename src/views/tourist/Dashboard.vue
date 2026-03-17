<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-2">{{ $t('dashboard.welcome', { name: store.currentUser?.name }) }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('dashboard.subtitle') }}</p>

    <div class="space-y-8">
      <section>
        <h2 class="text-xl font-semibold mb-4">{{ $t('dashboard.upcomingTours') }}</h2>
        <div v-if="upcomingBookings.length > 0" class="grid gap-4">
          <div
            v-for="b in upcomingBookings"
            :key="b.id"
            class="border rounded-lg p-4 flex items-center justify-between"
          >
            <div>
              <h3 class="font-medium">{{ getTour(b.tourId)?.title }}</h3>
              <p class="text-sm text-muted-foreground">{{ formatSlot(b) }}</p>
            </div>
            <RouterLink :to="`/booking/${b.id}`" class="text-primary hover:underline">{{ $t('dashboard.viewDetails') }}</RouterLink>
          </div>
        </div>
        <p v-else class="text-muted-foreground">{{ $t('dashboard.noUpcoming') }} <RouterLink to="/catalog" class="text-primary hover:underline">{{ $t('dashboard.browseTours') }}</RouterLink></p>
      </section>

      <section>
        <h2 class="text-xl font-semibold mb-4">{{ $t('dashboard.favorites') }}</h2>
        <div v-if="favoriteTours.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TourCard v-for="tour in favoriteTours" :key="tour.id" :tour="tour" />
        </div>
        <p v-else class="text-muted-foreground">{{ $t('dashboard.noFavorites') }} <RouterLink to="/catalog" class="text-primary hover:underline">{{ $t('dashboard.findTours') }}</RouterLink></p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { format } from 'date-fns'
import TourCard from '@/components/TourCard.vue'
import { useAppStore } from '@/stores/app'

const store = useAppStore()

const userBookings = computed(() => (store.currentUser ? store.getUserBookings(store.currentUser.id) : []))
const upcomingBookings = computed(() =>
  userBookings.value.filter((b) => b.status === 'confirmed' || b.status === 'pending_payment')
)
const favoriteIds = computed(() => (store.currentUser ? store.favorites.filter((f) => f.userId === store.currentUser!.id).map((f) => f.tourId) : []))
const favoriteTours = computed(() => store.tours.filter((t) => favoriteIds.value.includes(t.id)))

const getTour = (id: string) => store.getTourById(id)
const formatSlot = (b: { slotId: string; tourId: string }) => {
  const tour = store.getTourById(b.tourId)
  const slot = tour?.slots.find((s) => s.id === b.slotId)
  if (!slot) return ''
  return `${format(new Date(slot.date), 'MMM d, yyyy')} at ${slot.time}`
}
</script>
