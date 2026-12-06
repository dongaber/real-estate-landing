<template>
  <div class="layout-default">
    <header>
      <nav aria-label="Основная навигация">
        <NuxtLink to="/">Главная</NuxtLink>
        <NuxtLink to="/catalog">Каталог</NuxtLink>
        <NuxtLink to="/blog">Блог</NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer>
      <nav aria-label="Юридическая информация">
        <NuxtLink to="/offer">Публичная оферта</NuxtLink>
        <NuxtLink to="/privacy">Политика обработки персональных данных</NuxtLink>
      </nav>
    </footer>
  </div>
</template>
