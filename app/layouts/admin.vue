<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' });
</script>

<template>
  <div class="layout-admin">
    <header>
      <nav aria-label="Навигация админки">
        <NuxtLink to="/admin">Админка</NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
