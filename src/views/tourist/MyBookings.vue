<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-2">{{ $t('bookings.title') }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('bookings.subtitle') }}</p>

    <div v-if="userBookings.length > 0" class="space-y-4">
      <div
        v-for="b in userBookings"
        :key="b.id"
        class="border rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h3 class="font-medium">{{ getTour(b.tourId)?.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ formatSlot(b) }}</p>
          <span
            class="inline-block mt-2 px-2 py-0.5 rounded text-xs font-medium"
            :class="{
              'bg-green-100 text-green-800': b.status === 'confirmed',
              'bg-amber-100 text-amber-800': b.status === 'pending_payment',
              'bg-gray-100 text-gray-800': b.status === 'completed',
              'bg-red-100 text-red-800': b.status === 'cancelled',
            }"
          >
            {{ $t(`status.${b.status}`) }}
          </span>
        </div>
        <div class="flex gap-2">
          <RouterLink :to="`/booking/${b.id}`" class="px-4 py-2 rounded-md border">{{ $t('bookings.viewDetails') }}</RouterLink>
          <button
            v-if="b.status === 'confirmed'"
            class="px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm"
            @click="handleCancel(b.id)"
          >
            {{ $t('bookings.cancel') }}
          </button>
        </div>
      </div>
    </div>
    <p v-else class="text-muted-foreground">{{ $t('bookings.noBookings') }} <RouterLink to="/catalog" class="text-primary hover:underline">{{ $t('bookings.browseTours') }}</RouterLink></p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { format } from 'date-fns'
import { useAppStore } from '@/stores/app'

const store = useAppStore()

const userBookings = computed(() => (store.currentUser ? store.getUserBookings(store.currentUser.id) : []))

const getTour = (id: string) => store.getTourById(id)
const formatSlot = (b: { slotId: string; tourId: string; totalPrice: number }) => {
  const tour = store.getTourById(b.tourId)
  const slot = tour?.slots.find((s) => s.id === b.slotId)
  if (!slot) return ''
  return `${format(new Date(slot.date), 'MMM d, yyyy')} в ${slot.time} • ${b.totalPrice.toLocaleString('ru-RU')} ₽`
}

const { t } = useI18n()
const handleCancel = (id: string) => {
  if (confirm(t('bookings.cancelConfirm'))) {
    store.cancelBooking(id)
  }
}
</script>
