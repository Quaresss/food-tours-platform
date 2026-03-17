<template>
  <nav v-if="store.currentUser?.role === 'tourist'" class="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t z-50 pb-safe">
    <div class="flex items-center justify-around px-2 py-3">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors min-w-[64px]"
        :class="route.path === item.path ? 'text-primary' : 'text-muted-foreground'"
      >
        <Icon :icon="item.icon" class="h-5 w-5" :class="{ 'fill-current': route.path === item.path }" />
        <span class="text-xs">{{ $t(item.labelKey) }}</span>
      </RouterLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const store = useAppStore()
const navItems = [
  { path: '/', icon: 'ph:house', labelKey: 'mobileNav.home' },
  { path: '/catalog', icon: 'ph:magnifying-glass', labelKey: 'mobileNav.search' },
  { path: '/favorites', icon: 'ph:heart', labelKey: 'mobileNav.favorites' },
  { path: '/dashboard', icon: 'ph:user', labelKey: 'mobileNav.profile' },
]
</script>
