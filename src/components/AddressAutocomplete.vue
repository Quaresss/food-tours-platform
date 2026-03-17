<template>
  <div class="relative">
    <input
      :value="modelValue"
      type="text"
      autocomplete="off"
      class="w-full px-3 py-2 rounded-md border border-border"
      :placeholder="placeholder"
      @input="onInput"
      @focus="showDropdown = true"
      @blur="onBlur"
    />
    <div
      v-if="showDropdown && suggestions.length > 0"
      class="absolute top-full left-0 right-0 mt-1 bg-card border rounded-md shadow-lg z-50 max-h-60 overflow-y-auto"
    >
      <button
        v-for="(s, i) in suggestions"
        :key="i"
        type="button"
        class="w-full px-3 py-2 text-left text-sm hover:bg-muted first:rounded-t-md last:rounded-b-md"
        @mousedown.prevent="select(s)"
      >
        {{ s.displayName }}
      </button>
    </div>
    <div v-else-if="showDropdown && isLoading" class="absolute top-full left-0 right-0 mt-1 px-3 py-2 bg-card border rounded-md shadow-lg z-50 text-sm text-muted-foreground">
      {{ $t('organizer.formGeocoding') }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { searchAddresses, type AddressSuggestion } from '@/utils/geocode'

const props = defineProps<{
  modelValue: string
  placeholder?: string
  city?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  select: [suggestion: AddressSuggestion]
}>()

const showDropdown = ref(false)
const suggestions = ref<AddressSuggestion[]>([])
const isLoading = ref(false)
let debounceTimer: ReturnType<typeof setTimeout> | null = null

async function fetchSuggestions(query: string) {
  if (!query || query.length < 3) {
    suggestions.value = []
    return
  }
  isLoading.value = true
  try {
    const q = props.city ? `${query}, ${props.city}` : query
    suggestions.value = await searchAddresses(q, 'ru', 5)
  } finally {
    isLoading.value = false
  }
}

function debouncedFetch(query: string) {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => fetchSuggestions(query), 400)
}

function onInput(e: Event) {
  const v = (e.target as HTMLInputElement).value
  emit('update:modelValue', v)
  debouncedFetch(v)
}

function onBlur() {
  setTimeout(() => (showDropdown.value = false), 200)
}

function select(s: AddressSuggestion) {
  emit('update:modelValue', s.address)
  emit('select', s)
  showDropdown.value = false
  suggestions.value = []
}
</script>
