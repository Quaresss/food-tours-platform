<template>
  <header class="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
    <div class="container mx-auto px-4">
      <div class="flex h-16 items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div class="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Icon icon="ph:fork-knife" class="h-5 w-5 text-primary-foreground" />
          </div>
          <span class="text-xl font-semibold tracking-tight font-logo">TasteTrail</span>
        </RouterLink>

        <nav class="hidden md:flex items-center gap-6">
          <RouterLink to="/catalog" class="text-sm hover:text-primary transition-colors">{{ $t('nav.findTours') }}</RouterLink>
          <RouterLink to="/cities" class="text-sm hover:text-primary transition-colors">{{ $t('nav.cities') }}</RouterLink>
          <RouterLink to="/how-it-works" class="text-sm hover:text-primary transition-colors">{{ $t('nav.howItWorks') }}</RouterLink>
          <RouterLink
            v-if="store.currentUser?.role === 'organizer'"
            to="/organizer/my-tours"
            class="text-sm hover:text-primary transition-colors"
          >
            {{ $t('nav.myTours') }}
          </RouterLink>
        </nav>

        <div class="hidden md:flex items-center gap-3">
          <!-- Language switcher -->
          <div class="flex rounded-md border border-border overflow-hidden">
            <button
              type="button"
              class="px-3 py-1.5 text-sm transition-colors"
              :class="locale === 'ru' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'"
              @click="setLocale('ru')"
            >
              RU
            </button>
            <button
              type="button"
              class="px-3 py-1.5 text-sm transition-colors"
              :class="locale === 'en' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'"
              @click="setLocale('en')"
            >
              EN
            </button>
          </div>

          <template v-if="store.currentUser">
            <button
              v-if="store.currentUser.role === 'tourist'"
              type="button"
              class="p-2 rounded-md hover:bg-muted"
              @click="router.push('/favorites')"
            >
              <Icon icon="ph:heart" class="h-5 w-5" />
            </button>
            <div class="relative" ref="dropdownRef">
              <button
                type="button"
                class="p-2 rounded-md hover:bg-muted"
                @click="showDropdown = !showDropdown"
              >
                <Icon icon="ph:user" class="h-5 w-5" />
              </button>
              <div
                v-if="showDropdown"
                class="absolute right-0 mt-2 w-56 rounded-lg border bg-card shadow-lg py-2 z-50"
              >
                <div class="px-3 py-2 border-b">
                  <p class="text-sm font-medium">{{ store.currentUser.name }}</p>
                  <p class="text-xs text-muted-foreground">{{ store.currentUser.email }}</p>
                </div>
                <template v-if="store.currentUser.role === 'tourist'">
                  <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted" @click="router.push('/dashboard'); showDropdown = false">{{ $t('nav.dashboard') }}</button>
                  <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted" @click="router.push('/my-bookings'); showDropdown = false">{{ $t('nav.myBookings') }}</button>
                  <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted" @click="router.push('/favorites'); showDropdown = false">{{ $t('nav.favorites') }}</button>
                </template>
                <template v-else>
                  <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted" @click="router.push('/organizer/dashboard'); showDropdown = false">{{ $t('nav.dashboard') }}</button>
                  <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted" @click="router.push('/organizer/my-tours'); showDropdown = false">{{ $t('nav.myTours') }}</button>
                </template>
                <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted" @click="router.push('/profile'); showDropdown = false">{{ $t('nav.profile') }}</button>
                <button class="w-full px-3 py-2 text-left text-sm hover:bg-muted flex items-center gap-2" @click="handleLogout">
                  <Icon icon="ph:sign-out" class="h-4 w-4" /> {{ $t('nav.logout') }}
                </button>
              </div>
            </div>
          </template>
          <template v-else>
            <button class="px-4 py-2 text-sm hover:text-primary" @click="router.push('/login')">{{ $t('nav.login') }}</button>
            <button class="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium" @click="router.push('/register')">{{ $t('nav.signUp') }}</button>
          </template>
        </div>

        <div class="md:hidden flex items-center gap-2">
          <div class="flex rounded border border-border overflow-hidden">
            <button type="button" class="px-2 py-1 text-xs" :class="locale === 'ru' ? 'bg-primary text-primary-foreground' : ''" @click="setLocale('ru')">RU</button>
            <button type="button" class="px-2 py-1 text-xs" :class="locale === 'en' ? 'bg-primary text-primary-foreground' : ''" @click="setLocale('en')">EN</button>
          </div>
          <button type="button" class="p-2" @click="mobileMenuOpen = !mobileMenuOpen">
            <Icon icon="ph:list" class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile menu -->
    <div v-if="mobileMenuOpen" class="md:hidden border-t bg-card p-4">
      <div class="flex flex-col gap-2">
        <RouterLink to="/catalog" class="py-2" @click="mobileMenuOpen = false">{{ $t('nav.findTours') }}</RouterLink>
        <RouterLink to="/cities" class="py-2" @click="mobileMenuOpen = false">{{ $t('nav.cities') }}</RouterLink>
        <RouterLink to="/how-it-works" class="py-2" @click="mobileMenuOpen = false">{{ $t('nav.howItWorks') }}</RouterLink>
        <template v-if="store.currentUser">
          <div class="border-t pt-4 mt-4">
            <p class="font-medium">{{ store.currentUser.name }}</p>
            <p class="text-sm text-muted-foreground">{{ store.currentUser.email }}</p>
            <RouterLink to="/dashboard" class="block py-2" @click="mobileMenuOpen = false">{{ $t('nav.dashboard') }}</RouterLink>
            <RouterLink to="/my-bookings" class="block py-2" @click="mobileMenuOpen = false">{{ $t('nav.myBookings') }}</RouterLink>
            <RouterLink to="/favorites" class="block py-2" @click="mobileMenuOpen = false">{{ $t('nav.favorites') }}</RouterLink>
            <RouterLink to="/profile" class="block py-2" @click="mobileMenuOpen = false">{{ $t('nav.profile') }}</RouterLink>
          </div>
          <button class="mt-4 w-full py-2 border rounded-md" @click="handleLogout">{{ $t('nav.logout') }}</button>
        </template>
        <template v-else>
          <div class="border-t pt-4 mt-4 flex gap-2">
            <button class="flex-1 py-2 border rounded-md" @click="router.push('/login'); mobileMenuOpen = false">{{ $t('nav.login') }}</button>
            <button class="flex-1 py-2 rounded-md bg-primary text-primary-foreground" @click="router.push('/register'); mobileMenuOpen = false">{{ $t('nav.signUp') }}</button>
          </div>
        </template>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useAppStore } from '@/stores/app'
import { useI18n } from 'vue-i18n'
import { setLocale } from '@/i18n'

const { locale } = useI18n()
const router = useRouter()
const store = useAppStore()
const showDropdown = ref(false)
const mobileMenuOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const handleLogout = () => {
  store.logout()
  showDropdown.value = false
  mobileMenuOpen.value = false
  router.push('/')
}

const handleClickOutside = (e: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
    showDropdown.value = false
  }
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>
