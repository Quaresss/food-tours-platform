<template>
  <RouterLink
    :to="`/tour/${tour.id}`"
    class="group block bg-card rounded-lg overflow-hidden border hover:shadow-lg transition-all duration-300"
    :class="{ 'opacity-75': isSoldOut }"
  >
    <div class="relative aspect-[4/3] overflow-hidden">
      <img
        :src="tour.images[0]"
        :alt="tour.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <button
        v-if="store.currentUser?.role === 'tourist'"
        type="button"
        class="absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center transition-all duration-200"
        :class="isFav ? 'bg-primary text-primary-foreground' : 'bg-white/90 text-foreground hover:bg-white'"
        @click.prevent="handleFavoriteClick"
      >
        <Icon icon="ph:heart" class="h-4 w-4" :class="{ 'fill-current': isFav }" />
      </button>
      <div class="absolute top-3 left-3 flex flex-col gap-2">
        <span v-if="isSoldOut" class="px-2 py-1 rounded text-xs font-medium bg-destructive/90 text-white backdrop-blur-sm">{{ $t('tour.soldOut') }}</span>
        <span v-else-if="isAlmostGone" class="px-2 py-1 rounded text-xs font-medium bg-accent/90 text-accent-foreground backdrop-blur-sm">{{ $t('tour.almostGone') }}</span>
      </div>
    </div>
    <div class="p-4">
      <div class="flex items-center gap-1 text-sm text-muted-foreground mb-2">
        <Icon icon="ph:map-pin" class="h-3.5 w-3.5" />
        <span>{{ tour.city }}</span>
      </div>
      <h3 class="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">{{ tour.title }}</h3>
      <div class="flex items-center gap-4 text-sm text-muted-foreground mb-3">
        <div class="flex items-center gap-1">
          <Icon icon="ph:clock" class="h-3.5 w-3.5" />
          <span>{{ tour.duration }}h</span>
        </div>
        <div class="flex items-center gap-1">
          <Icon icon="ph:users" class="h-3.5 w-3.5" />
          <span>{{ $t('tour.maxGuests', { n: tour.maxGuests }) }}</span>
        </div>
        <div v-if="tour.rating" class="flex items-center gap-1">
          <Icon icon="ph:star" class="h-3.5 w-3.5 fill-current text-amber-500" />
          <span class="text-foreground font-medium">{{ tour.rating.toFixed(1) }}</span>
          <span>({{ tour.reviewCount }})</span>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span
          v-for="cuisine in tour.cuisine.slice(0, 2)"
          :key="cuisine"
          class="px-2 py-0.5 rounded text-xs bg-secondary/20"
        >
          {{ $t(`cuisine.${cuisine}`) }}
        </span>
      </div>
      <div class="flex items-center justify-between pt-3 border-t">
        <div>
          <div class="text-xl font-semibold">{{ tour.price.toLocaleString('ru-RU') }} ₽</div>
          <div class="text-xs text-muted-foreground">{{ $t('tour.perPerson') }}</div>
        </div>
        <div v-if="!isSoldOut" class="text-right">
          <div v-if="isAlmostGone" class="text-xs text-accent font-medium mb-1">{{ $t('tour.seatsLeft', { n: availableSeats }) }}</div>
          <span class="inline-block px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium group-hover:bg-primary/90">{{ $t('tour.bookNow') }}</span>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { Tour } from '@/types'
import { useAppStore } from '@/stores/app'

const props = defineProps<{ tour: Tour }>()
const store = useAppStore()

const totalSeats = computed(() => props.tour.slots.reduce((sum, s) => sum + s.availableSeats, 0))
const bookedSeats = computed(() => props.tour.slots.reduce((sum, s) => sum + s.bookedSeats, 0))
const availableSeats = computed(() => totalSeats.value - bookedSeats.value)
const isSoldOut = computed(() => availableSeats.value === 0)
const isAlmostGone = computed(() => availableSeats.value > 0 && availableSeats.value < 3)
const isFav = computed(() => store.currentUser ? store.isFavorite(store.currentUser.id, props.tour.id) : false)

const handleFavoriteClick = () => {
  if (store.currentUser) {
    store.toggleFavorite(store.currentUser.id, props.tour.id)
  }
}
</script>
