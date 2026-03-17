<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-3xl font-bold mb-8">{{ $t('organizer.createTourTitle') }}</h1>
    <TourForm />
  </div>
</template>

<script setup lang="ts">
import TourForm from '@/components/TourForm.vue'
</script>
