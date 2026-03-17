<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-3xl font-bold mb-8">{{ $t('organizer.editTour') }}</h1>
    <p v-if="tour" class="text-muted-foreground mb-6">{{ $t('organizer.editing') }} {{ tour.title }}</p>
    <p v-else class="text-muted-foreground mb-6">{{ $t('organizer.tourNotFound') }}</p>
    <TourForm v-if="tour" :tour="tour" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'
import TourForm from '@/components/TourForm.vue'

const id = useRoute().params.id as string
const store = useAppStore()

const tour = computed(() => store.getTourById(id!))
</script>
