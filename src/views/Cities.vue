<template>
  <div class="container mx-auto px-4 py-12">
    <h1 class="text-3xl md:text-4xl font-bold mb-2">{{ $t('cities.title') }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('cities.subtitle') }}</p>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <RouterLink
        v-for="city in FEATURED_CITIES"
        :key="city.name"
        :to="`/city/${city.name.toLowerCase()}`"
        class="group relative aspect-square rounded-lg overflow-hidden hover:shadow-lg transition-all"
      >
        <img :src="city.image" :alt="city.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 class="font-semibold mb-1">{{ city.name }}</h3>
          <p class="text-xs text-white/80">{{ city.tourCount }} {{ $t('cities.tours') }}</p>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FEATURED_CITIES } from '@/data/mock-data'
</script>
