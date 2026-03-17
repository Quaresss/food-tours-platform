<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-12 px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <RouterLink to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
            <Icon icon="ph:fork-knife" class="h-6 w-6 text-primary-foreground" />
          </div>
          <span class="text-2xl font-semibold font-logo">TasteTrail</span>
        </RouterLink>
        <h1 class="text-3xl font-bold mb-2">Welcome Back</h1>
        <p class="text-muted-foreground">Sign in to your account to continue</p>
      </div>

      <div class="bg-card border rounded-lg p-8">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label for="email" class="block text-sm font-medium mb-2">{{ $t('auth.email') }}</label>
            <input
              id="email"
              v-model="email"
              type="email"
              :placeholder="$t('auth.emailPlaceholder')"
              required
              class="w-full px-3 py-2 rounded-md border border-border"
            />
          </div>
          <div>
            <label for="password" class="block text-sm font-medium mb-2">{{ $t('auth.password') }}</label>
            <input
              id="password"
              v-model="password"
              type="password"
              :placeholder="$t('auth.passwordPlaceholder')"
              required
              class="w-full px-3 py-2 rounded-md border border-border"
            />
          </div>
          <button type="submit" class="w-full py-3 rounded-md bg-primary text-primary-foreground font-medium disabled:opacity-50" :disabled="isLoading">
            {{ isLoading ? $t('auth.signingIn') : $t('auth.signIn') }}
          </button>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t" />
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="bg-card px-2 text-muted-foreground">{{ $t('auth.orDemo') }}</span>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3 mt-6">
            <button
              type="button"
              class="py-2 border rounded-md"
              :disabled="isLoading"
              @click="handleDemoLogin('tourist')"
            >
              {{ $t('auth.touristDemo') }}
            </button>
            <button
              type="button"
              class="py-2 border rounded-md"
              :disabled="isLoading"
              @click="handleDemoLogin('organizer')"
            >
              {{ $t('auth.organizerDemo') }}
            </button>
          </div>
        </div>

        <p class="text-center text-sm text-muted-foreground mt-6">
{{ $t('auth.noAccount') }}
            <RouterLink to="/register" class="text-primary hover:underline">{{ $t('auth.signUp') }}</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const store = useAppStore()
const email = ref('')
const password = ref('')
const isLoading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  isLoading.value = true
  error.value = ''
  try {
    await store.login(email.value, password.value)
    router.push('/')
  } catch {
    error.value = 'Invalid email or password'
  } finally {
    isLoading.value = false
  }
}

const handleDemoLogin = async (role: 'tourist' | 'organizer') => {
  const demoEmail = role === 'tourist' ? 'tourist@example.com' : 'organizer@example.com'
  email.value = demoEmail
  password.value = 'demo'
  isLoading.value = true
  try {
    await store.login(demoEmail, 'demo')
    router.push('/')
  } catch {
    error.value = 'Login failed'
  } finally {
    isLoading.value = false
  }
}
</script>
