<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-3xl font-bold mb-8">{{ $t('profile.title') }}</h1>
    <div v-if="store.currentUser" class="space-y-6">
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('profile.name') }}</label>
        <input :value="store.currentUser.name" class="w-full px-3 py-2 rounded-md border border-border" readonly />
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('profile.email') }}</label>
        <input :value="store.currentUser.email" class="w-full px-3 py-2 rounded-md border border-border" readonly />
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('profile.role') }}</label>
        <input :value="store.currentUser.role" class="w-full px-3 py-2 rounded-md border border-border capitalize" readonly />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '@/stores/app'

const store = useAppStore()
</script>
