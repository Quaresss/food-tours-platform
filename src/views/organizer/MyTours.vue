<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-2">{{ $t('organizer.myTours') }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('organizer.manageTours') }}</p>

    <RouterLink to="/organizer/tour/create" class="inline-block mb-6 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium">{{ $t('organizer.createTourBtn') }}</RouterLink>

    <div v-if="organizerTours.length > 0" class="grid gap-4">
      <div v-for="t in organizerTours" :key="t.id" class="border rounded-lg p-4 flex items-center justify-between">
        <div>
          <h3 class="font-medium">{{ t.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ t.city }} • {{ t.price.toLocaleString('ru-RU') }} ₽/{{ $t('organizer.perPerson') }} • {{ $t(`status.${t.status}`) }}</p>
        </div>
        <div class="flex gap-2">
          <RouterLink :to="`/organizer/tour/${t.id}/edit`" class="px-4 py-2 rounded-md border">{{ $t('organizer.edit') }}</RouterLink>
          <RouterLink :to="`/organizer/tour/${t.id}/bookings`" class="px-4 py-2 rounded-md border">{{ $t('organizer.bookings') }}</RouterLink>
          <RouterLink :to="`/organizer/tour/${t.id}/analytics`" class="px-4 py-2 rounded-md border">{{ $t('organizer.analytics') }}</RouterLink>
        </div>
      </div>
    </div>
    <p v-else class="text-muted-foreground">{{ $t('organizer.noToursYet') }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const store = useAppStore()

const organizerTours = computed(() =>
  store.tours.filter((t) => t.organizerId === store.currentUser?.id)
)
</script>
