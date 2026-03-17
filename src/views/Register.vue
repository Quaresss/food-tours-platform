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
        <h1 class="text-3xl font-bold mb-2">{{ $t('auth.createAccount') }}</h1>
        <p class="text-muted-foreground">{{ $t('auth.joinTastePath') }}</p>
      </div>

      <div class="bg-card border rounded-lg p-8">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label for="name" class="block text-sm font-medium mb-2">{{ $t('auth.name') }}</label>
            <input id="name" v-model="name" type="text" :placeholder="$t('auth.namePlaceholder')" required class="w-full px-3 py-2 rounded-md border border-border" />
          </div>
          <div>
            <label for="email" class="block text-sm font-medium mb-2">{{ $t('auth.email') }}</label>
            <input id="email" v-model="email" type="email" placeholder="you@example.com" required class="w-full px-3 py-2 rounded-md border border-border" />
          </div>
          <div>
            <label for="password" class="block text-sm font-medium mb-2">{{ $t('auth.password') }}</label>
            <input id="password" v-model="password" type="password" :placeholder="$t('auth.createPassword')" required class="w-full px-3 py-2 rounded-md border border-border" />
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">{{ $t('auth.iAm') }}</label>
            <div class="flex gap-4">
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-model="role" type="radio" value="tourist" />
                <span>{{ $t('auth.tourist') }}</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-model="role" type="radio" value="organizer" />
                <span>{{ $t('auth.organizer') }}</span>
              </label>
            </div>
          </div>
          <button type="submit" class="w-full py-3 rounded-md bg-primary text-primary-foreground font-medium disabled:opacity-50" :disabled="isLoading">
            {{ isLoading ? $t('auth.creatingAccount') : $t('nav.signUp') }}
          </button>
        </form>

        <p class="text-center text-sm text-muted-foreground mt-6">
{{ $t('auth.hasAccount') }}
            <RouterLink to="/login" class="text-primary hover:underline">{{ $t('auth.signInLink') }}</RouterLink>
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
const name = ref('')
const email = ref('')
const password = ref('')
const role = ref<'tourist' | 'organizer'>('tourist')
const isLoading = ref(false)

const handleSubmit = async () => {
  isLoading.value = true
  try {
    await store.register(email.value, password.value, name.value, role.value)
    router.push('/')
  } finally {
    isLoading.value = false
  }
}
</script>
