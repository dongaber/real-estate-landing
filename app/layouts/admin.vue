<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' });

const { user, fetch: refreshSession } = useUserSession();

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' });
  await refreshSession();
  await navigateTo('/admin/login', { replace: true });
}
</script>

<template>
  <div class="layout-admin">
    <header>
      <nav aria-label="Навигация админки">
        <NuxtLink to="/admin">Админка</NuxtLink>
      </nav>

      <div v-if="user">
        <span>{{ user.login }}</span>
        <button type="button" @click="logout">Выйти</button>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
