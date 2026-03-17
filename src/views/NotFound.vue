<template>
  <div class="container mx-auto px-4 py-24 text-center">
    <h1 class="text-4xl font-bold mb-4">{{ $t('notFound.title') }}</h1>
    <p class="text-muted-foreground mb-8">{{ $t('notFound.message') }}</p>
    <RouterLink to="/" class="px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium">{{ $t('notFound.goHome') }}</RouterLink>
  </div>
</template>
