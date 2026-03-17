<template>
  <div class="container mx-auto px-4 py-12 max-w-2xl">
    <h1 class="text-3xl md:text-4xl font-bold mb-6">{{ $t('contact.title') }}</h1>
    <form class="space-y-4">
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('contact.name') }}</label>
        <input type="text" class="w-full px-3 py-2 rounded-md border border-border" :placeholder="$t('contact.namePlaceholder')" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('contact.email') }}</label>
        <input type="email" class="w-full px-3 py-2 rounded-md border border-border" :placeholder="$t('contact.emailPlaceholder')" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-2">{{ $t('contact.message') }}</label>
        <textarea rows="4" class="w-full px-3 py-2 rounded-md border border-border" :placeholder="$t('contact.messagePlaceholder')" />
      </div>
      <button type="submit" class="w-full py-3 rounded-md bg-primary text-primary-foreground font-medium">{{ $t('contact.sendMessage') }}</button>
    </form>
  </div>
</template>
