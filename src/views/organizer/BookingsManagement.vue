<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-2">{{ $t('organizer.bookingsTitle') }}</h1>
    <p v-if="tour" class="text-muted-foreground mb-8">{{ tour.title }}</p>
    <p v-else class="text-muted-foreground mb-8">{{ $t('organizer.tourNotFound') }}</p>

    <div v-if="tour && tourBookings.length > 0" class="space-y-4">
      <div v-for="b in tourBookings" :key="b.id" class="border rounded-lg p-4">
        <div class="flex justify-between items-start">
          <div>
            <p class="font-medium">{{ b.guestCount }} {{ $t('organizer.guests') }}</p>
            <p class="text-sm text-muted-foreground">{{ formatSlot(b) }}</p>
            <span
              class="inline-block mt-2 px-2 py-0.5 rounded text-xs"
              :class="{
                'bg-green-100 text-green-800': b.status === 'confirmed',
                'bg-amber-100 text-amber-800': b.status === 'pending_payment',
                'bg-red-100 text-red-800': b.status === 'cancelled',
              }"
            >
              {{ $t(`status.${b.status}`) }}
            </span>
          </div>
          <p class="font-semibold">{{ b.totalPrice.toLocaleString('ru-RU') }} ₽</p>
        </div>
      </div>
    </div>
    <p v-else-if="tour" class="text-muted-foreground">{{ $t('organizer.noBookingsForTour') }}</p>
    <RouterLink to="/organizer/my-tours" class="inline-block mt-6 text-primary hover:underline">{{ $t('organizer.backToMyTours') }}</RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { format } from 'date-fns'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const id = route.params.id as string
const store = useAppStore()

const tour = computed(() => store.getTourById(id!))
const tourBookings = computed(() => store.bookings.filter((b) => b.tourId === id))

const formatSlot = (b: { slotId: string }) => {
  const slot = tour.value?.slots.find((s) => s.id === b.slotId)
  if (!slot) return ''
  return `${format(new Date(slot.date), 'MMM d, yyyy')} at ${slot.time}`
}
</script>
