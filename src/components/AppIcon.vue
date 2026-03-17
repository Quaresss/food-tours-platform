<template>
  <Icon :icon="icon" :class="className" />
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

defineProps<{
  icon: string
  className?: string
}>()
</script>
