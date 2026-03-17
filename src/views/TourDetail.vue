<template>
  <div v-if="!tour" class="container mx-auto px-4 py-16 text-center">
    <h1 class="text-2xl font-bold mb-4">Tour {{ $t('common.notFound') }}</h1>
    <button class="px-4 py-2 rounded-md bg-primary text-primary-foreground" @click="router.push('/catalog')">{{ $t('common.browseTours') }}</button>
  </div>

  <div v-else class="min-h-screen bg-background">
    <div class="relative h-[400px] md:h-[500px] bg-muted">
      <img :src="tour.images[currentImageIndex]" :alt="tour.title" class="w-full h-full object-cover" />
      <button
        v-if="tour.images.length > 1"
        class="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg"
        @click="prevImage"
      >
        <Icon icon="ph:caret-left" class="h-5 w-5" />
      </button>
      <button
        v-if="tour.images.length > 1"
        class="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg"
        @click="nextImage"
      >
        <Icon icon="ph:caret-right" class="h-5 w-5" />
      </button>
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        <button
          v-for="(_, i) in tour.images"
          :key="i"
          class="h-2 rounded-full transition-all"
          :class="i === currentImageIndex ? 'w-8 bg-white' : 'w-2 bg-white/60'"
          @click="currentImageIndex = i"
        />
      </div>
    </div>

    <div class="container mx-auto px-4 py-8">
      <div class="grid lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2">
          <div class="mb-6">
            <div class="flex items-start justify-between gap-4 mb-3">
              <div class="flex-1">
                <div class="flex items-center gap-2 text-muted-foreground mb-2">
                  <Icon icon="ph:map-pin" class="h-4 w-4" />
                  <span>{{ tour.city }}</span>
                </div>
                <h1 class="text-3xl md:text-4xl font-bold mb-3">{{ tour.title }}</h1>
              </div>
              <button
                v-if="store.currentUser?.role === 'tourist'"
                class="p-2 rounded-md border"
                :class="isFav ? 'bg-primary text-primary-foreground' : ''"
                @click="handleFavoriteClick"
              >
                <Icon icon="ph:heart" class="h-5 w-5" :class="{ 'fill-current': isFav }" />
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-4 text-sm">
              <div class="flex items-center gap-1">
                <Icon icon="ph:clock" class="h-4 w-4 text-muted-foreground" />
                <span>{{ tour.duration }} {{ $t('tour.hours') }}</span>
              </div>
              <div class="flex items-center gap-1">
                <Icon icon="ph:users" class="h-4 w-4 text-muted-foreground" />
                <span>{{ $t('tour.maxGuests', { n: tour.maxGuests }) }}</span>
              </div>
              <div v-if="tour.rating" class="flex items-center gap-1">
                <Icon icon="ph:star" class="h-4 w-4 fill-current text-amber-500" />
                <span class="font-medium">{{ tour.rating.toFixed(1) }}</span>
                <span class="text-muted-foreground">({{ tour.reviewCount }} {{ $t('tour.reviewsCount') }})</span>
              </div>
            </div>
            <div class="flex flex-wrap gap-2 mt-4">
              <span v-for="c in tour.cuisine" :key="c" class="px-2 py-0.5 rounded text-sm bg-secondary/20">{{ $t(`cuisine.${c}`) }}</span>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <h2 class="text-xl font-semibold mb-3">{{ $t('tour.aboutTour') }}</h2>
              <p class="text-muted-foreground leading-relaxed">{{ tour.description }}</p>
            </div>
            <div>
              <h2 class="text-xl font-semibold mb-3">{{ $t('tour.highlights') }}</h2>
              <ul class="space-y-2">
                <li v-for="(h, i) in tour.highlights" :key="i" class="flex items-start gap-2">
                  <span class="text-primary">•</span>
                  <span>{{ h }}</span>
                </li>
              </ul>
            </div>
            <div>
              <h2 class="text-xl font-semibold mb-3">{{ $t('tour.included') }}</h2>
              <ul class="space-y-2">
                <li v-for="(item, i) in tour.included" :key="i" class="flex items-start gap-2">
                  <span class="text-primary">✓</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
            <div class="mb-6">
              <TourMap :stops="tour.stops" />
            </div>
            <div>
              <h2 class="text-xl font-semibold mb-3">{{ $t('tour.tourStops') }}</h2>
              <div v-for="(stop, i) in tour.stops" :key="stop.id" class="flex gap-4 pb-4">
                <div class="flex flex-col items-center">
                  <div class="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                    {{ i + 1 }}
                  </div>
                  <div v-if="i < tour.stops.length - 1" class="w-0.5 flex-1 bg-border my-2" />
                </div>
                <div class="flex-1">
                  <h3 class="font-semibold mb-1">{{ stop.name }}</h3>
                  <p class="text-sm text-muted-foreground mb-2">{{ stop.description }}</p>
                  <p class="text-sm text-muted-foreground">{{ stop.address }}</p>
                </div>
                <img v-if="stop.image" :src="stop.image" :alt="stop.name" class="w-24 h-24 rounded-lg object-cover" />
              </div>
            </div>
            <div>
              <h2 class="text-xl font-semibold mb-3">{{ $t('tour.reviews') }}</h2>
              <div v-if="reviews.length > 0" class="space-y-4">
                <div class="bg-muted/50 rounded-lg p-6 text-center mb-4">
                  <div class="text-4xl font-bold mb-2">{{ tour.rating?.toFixed(1) }}</div>
                  <p class="text-sm text-muted-foreground">{{ $t('tour.basedOn') }} {{ tour.reviewCount }} {{ $t('tour.reviewsCount') }}</p>
                </div>
                <div v-for="r in reviews" :key="r.id" class="border rounded-lg p-4">
                  <div class="flex justify-between mb-2">
                    <p class="font-semibold">{{ r.userName }}</p>
                    <span class="text-sm text-muted-foreground">{{ format(new Date(r.createdAt), 'MMM d, yyyy') }}</span>
                  </div>
                  <div class="flex gap-1 mb-2">
                    <Icon v-for="i in 5" :key="i" icon="ph:star" class="h-3.5 w-3.5" :class="i <= r.rating ? 'fill-amber-500 text-amber-500' : 'text-muted-foreground'" />
                  </div>
                  <p class="text-muted-foreground">{{ r.comment }}</p>
                </div>
              </div>
              <p v-else class="text-center text-muted-foreground py-8">{{ $t('tour.noReviews') }}</p>
            </div>
          </div>
        </div>

        <div class="hidden lg:block">
          <div class="sticky top-24 border rounded-lg p-6 bg-card">
            <div class="mb-6">
              <div class="text-3xl font-bold mb-1">{{ tour.price.toLocaleString('ru-RU') }} ₽</div>
              <div class="text-sm text-muted-foreground">{{ $t('tour.perPerson') }}</div>
            </div>
            <div v-if="isSoldOut" class="text-center py-8">
              <span class="px-2 py-1 rounded text-sm bg-destructive text-white">{{ $t('tour.soldOut') }}</span>
              <p class="text-sm text-muted-foreground mt-3">{{ $t('tour.allBooked') }}</p>
            </div>
            <template v-else>
              <div class="mb-6">
                <label class="text-sm font-medium mb-3 block">{{ $t('tour.selectDateTime') }}</label>
                <div class="space-y-2">
                  <button
                    v-for="slot in availableSlots"
                    :key="slot.id"
                    class="w-full border rounded-lg p-3 text-left hover:border-primary transition-colors"
                    :class="selectedSlotId === slot.id && 'border-primary bg-primary/5'"
                    @click="selectedSlotId = slot.id"
                  >
                    <div class="flex justify-between mb-1">
                      <span class="font-medium">{{ format(new Date(slot.date), 'MMM d, yyyy') }}</span>
                      <span v-if="slot.available < 3" class="text-xs text-accent">{{ slot.available }} {{ $t('tour.left') }}</span>
                    </div>
                    <div class="text-sm text-muted-foreground">{{ slot.time }}</div>
                  </button>
                </div>
              </div>
              <button
                class="w-full py-3 rounded-md bg-primary text-primary-foreground font-medium disabled:opacity-50"
                :disabled="!selectedSlotId"
                @click="handleBookClick"
              >
                {{ selectedSlotId ? $t('tour.continueToBook') : $t('tour.selectSlot') }}
              </button>
            </template>
            <div class="mt-6 pt-6 border-t space-y-2 text-sm text-muted-foreground">
              <p>• {{ $t('tour.freeCancellation') }}</p>
              <p>• {{ $t('tour.instantConfirmation') }}</p>
              <p>• {{ $t('tour.mobileVoucher') }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t p-4 z-40">
        <div class="flex items-center justify-between gap-4">
          <div>
            <div class="text-xl font-bold">{{ tour.price.toLocaleString('ru-RU') }} ₽</div>
            <div class="text-xs text-muted-foreground">per person</div>
          </div>
          <button
            class="flex-1 max-w-xs py-3 rounded-md bg-primary text-primary-foreground font-medium disabled:opacity-50"
            :disabled="isSoldOut"
            @click="handleBookClick"
          >
            {{ isSoldOut ? $t('tour.soldOut') : $t('tour.bookNow') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { format } from 'date-fns'
import TourMap from '@/components/TourMap.vue'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const id = useRoute().params.id as string
const store = useAppStore()

const currentImageIndex = ref(0)
const selectedSlotId = ref<string | null>(null)

const tour = computed(() => store.getTourById(id!))
const reviews = computed(() => (id ? store.getTourReviews(id) : []))
const isFav = computed(() => (store.currentUser && tour.value ? store.isFavorite(store.currentUser.id, tour.value.id) : false))

const availableSlots = computed(() =>
  tour.value
    ? tour.value.slots
        .filter((s) => s.bookedSeats < s.availableSeats)
        .map((s) => ({
          ...s,
          available: s.availableSeats - s.bookedSeats,
        }))
    : []
)

const isSoldOut = computed(() => {
  if (!tour.value) return false
  const total = tour.value.slots.reduce((sum, s) => sum + s.availableSeats, 0)
  const booked = tour.value.slots.reduce((sum, s) => sum + s.bookedSeats, 0)
  return total - booked === 0
})

const nextImage = () => {
  if (tour.value) currentImageIndex.value = (currentImageIndex.value + 1) % tour.value.images.length
}
const prevImage = () => {
  if (tour.value) currentImageIndex.value = (currentImageIndex.value - 1 + tour.value.images.length) % tour.value.images.length
}

const handleFavoriteClick = () => {
  if (store.currentUser) {
    store.toggleFavorite(store.currentUser.id, tour.value!.id)
  } else {
    router.push('/login')
  }
}

const handleBookClick = () => {
  if (!store.currentUser) {
    router.push('/login')
    return
  }
  if (!selectedSlotId.value && availableSlots.value.length) {
    selectedSlotId.value = availableSlots.value[0].id
    return
  }
  if (selectedSlotId.value) {
    store.setCheckoutState({
      tourId: tour.value!.id,
      slotId: selectedSlotId.value,
      guestCount: 1,
      step: 1,
    })
    router.push('/checkout')
  }
}
</script>
