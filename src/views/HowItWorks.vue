<template>
  <div class="min-h-screen bg-background">
    <section class="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{{ $t('howItWorks.title') }}</h1>
          <p class="text-lg text-muted-foreground max-w-2xl mx-auto">{{ $t('howItWorks.subtitle') }}</p>
        </div>

        <!-- For Tourists -->
        <div class="mb-20">
          <h2 class="text-xl md:text-2xl font-semibold mb-8 flex items-center justify-center gap-2">
            <Icon icon="ph:map-trifold" class="h-6 w-6 text-primary" />
            {{ $t('howItWorks.forTourists') }}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div
              v-for="(step, i) in $tm('howItWorks.touristsSteps')"
              :key="'tourist-' + i"
              class="relative group"
            >
              <div class="bg-card border rounded-xl p-6 h-full flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <div class="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon :icon="TOURIST_ICONS[i]" class="h-7 w-7 text-primary" />
                </div>
                <span class="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                  {{ i + 1 }}
                </span>
                <p class="text-sm text-muted-foreground">{{ step }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- For Organizers -->
        <div>
          <h2 class="text-xl md:text-2xl font-semibold mb-8 flex items-center justify-center gap-2">
            <Icon icon="ph:storefront" class="h-6 w-6 text-primary" />
            {{ $t('howItWorks.forOrganizers') }}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div
              v-for="(step, i) in $tm('howItWorks.organizersSteps')"
              :key="'organizer-' + i"
              class="relative group"
            >
              <div class="bg-card border rounded-xl p-6 h-full flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
                <div class="h-14 w-14 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Icon :icon="ORGANIZER_ICONS[i]" class="h-7 w-7 text-secondary" />
                </div>
                <span class="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-secondary text-secondary-foreground text-sm font-bold flex items-center justify-center">
                  {{ i + 1 }}
                </span>
                <p class="text-sm text-muted-foreground">{{ step }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const TOURIST_ICONS = ['ph:magnifying-glass', 'ph:calendar-check', 'ph:credit-card', 'ph:hand-waving']
const ORGANIZER_ICONS = ['ph:pen', 'ph:megaphone', 'ph:clipboard-text', 'ph:wallet']
</script>
