<template>
  <footer class="border-t bg-card mt-auto">
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <RouterLink to="/" class="flex items-center gap-2 mb-4">
            <div class="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Icon icon="ph:fork-knife" class="h-5 w-5 text-primary-foreground" />
            </div>
            <span class="text-xl font-semibold font-logo">TasteTrail</span>
          </RouterLink>
          <p class="text-sm text-muted-foreground">
            {{ $t('footer.tagline') }}
          </p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">{{ $t('footer.explore') }}</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/catalog" class="text-muted-foreground hover:text-primary transition-colors">{{ $t('nav.findTours') }}</RouterLink></li>
            <li><RouterLink to="/cities" class="text-muted-foreground hover:text-primary transition-colors">{{ $t('cities.title') }}</RouterLink></li>
            <li><RouterLink to="/how-it-works" class="text-muted-foreground hover:text-primary transition-colors">{{ $t('nav.howItWorks') }}</RouterLink></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">{{ $t('footer.company') }}</h4>
          <ul class="space-y-2 text-sm">
            <li><RouterLink to="/about" class="text-muted-foreground hover:text-primary transition-colors">{{ $t('footer.aboutUs') }}</RouterLink></li>
            <li><RouterLink to="/contact" class="text-muted-foreground hover:text-primary transition-colors">{{ $t('footer.contact') }}</RouterLink></li>
            <li><RouterLink to="/register" class="text-muted-foreground hover:text-primary transition-colors">{{ $t('footer.becomeOrganizer') }}</RouterLink></li>
          </ul>
        </div>
      </div>
      <div class="border-t mt-8 pt-8 flex justify-between items-center">
        <p class="text-sm text-muted-foreground">{{ $t('footer.copyright') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
</script>
