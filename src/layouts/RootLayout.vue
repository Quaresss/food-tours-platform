<template>
  <div class="flex flex-col min-h-screen">
    <AppHeader />
    <main class="flex-1 pb-20 md:pb-0">
      <RouterView />
    </main>
    <AppFooter />
    <AppMobileNav />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import AppMobileNav from '@/components/AppMobileNav.vue'
</script>
