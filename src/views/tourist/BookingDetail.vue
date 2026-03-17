<template>
  <div v-if="!booking" class="container mx-auto px-4 py-16 text-center">
    <h1 class="text-2xl font-bold mb-4">{{ $t('bookingDetail.notFound') }}</h1>
    <RouterLink to="/my-bookings" class="text-primary hover:underline">{{ $t('bookingDetail.backToBookings') }}</RouterLink>
  </div>

  <div v-else class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-3xl font-bold mb-2">{{ $t('bookingDetail.title') }}</h1>
    <p class="text-muted-foreground mb-6">{{ tour?.title }}</p>

    <div class="border rounded-lg p-6 space-y-4">
      <div class="flex justify-between">
        <span class="text-muted-foreground">{{ $t('bookingDetail.status') }}</span>
        <span
          class="px-2 py-0.5 rounded text-xs font-medium"
          :class="{
            'bg-green-100 text-green-800': booking.status === 'confirmed',
            'bg-amber-100 text-amber-800': booking.status === 'pending_payment',
            'bg-gray-100 text-gray-800': booking.status === 'completed',
            'bg-red-100 text-red-800': booking.status === 'cancelled',
          }"
        >
          {{ $t(`status.${booking.status}`) }}
        </span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted-foreground">{{ $t('bookingDetail.date') }}</span>
        <span>{{ format(new Date(slot?.date || ''), 'MMM d, yyyy') }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted-foreground">{{ $t('bookingDetail.time') }}</span>
        <span>{{ slot?.time }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-muted-foreground">{{ $t('bookingDetail.guests') }}</span>
        <span>{{ booking.guestCount }}</span>
      </div>
      <div class="flex justify-between font-semibold pt-4 border-t">
        <span>{{ $t('bookingDetail.total') }}</span>
        <span>{{ booking.totalPrice.toLocaleString('ru-RU') }} ₽</span>
      </div>
    </div>

    <div class="mt-6 space-y-2 text-sm text-muted-foreground">
      <p>• {{ $t('tour.policy1') }}</p>
      <p>• {{ $t('tour.policy2') }}</p>
      <p>• {{ $t('tour.policy3') }}</p>
    </div>

    <div class="mt-8 flex gap-4">
      <RouterLink :to="`/tour/${tour?.id}`" class="px-4 py-2 rounded-md border">{{ $t('bookingDetail.viewTour') }}</RouterLink>
      <button
        v-if="booking.status === 'confirmed'"
        class="px-4 py-2 rounded-md bg-destructive text-destructive-foreground"
        @click="handleCancel"
      >
        {{ $t('bookingDetail.cancelBooking') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { format } from 'date-fns'
import { useAppStore } from '@/stores/app'

const id = useRoute().params.id as string
const store = useAppStore()

const booking = computed(() => store.bookings.find((b) => b.id === id))
const tour = computed(() => (booking.value ? store.getTourById(booking.value.tourId) : null))
const slot = computed(() => tour.value?.slots.find((s) => s.id === booking.value?.slotId))

const { t } = useI18n()
const handleCancel = () => {
  if (confirm(t('bookings.cancelConfirm'))) {
    store.cancelBooking(id!)
  }
}
</script>
