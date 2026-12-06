// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/a11y',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/fonts',
    'nuxt-auth-utils',
  ],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
    },
  },

  css: ['~/assets/css/main.css'],

  // Переопределяется через переменные окружения NUXT_*
  runtimeConfig: {
    databaseUrl: '.data/db.sqlite',
    // Первый администратор: создаётся при старте, если в базе нет пользователей
    admin: {
      login: '',
      password: '',
    },
    session: {
      maxAge: 60 * 60 * 24 * 7, // 7 дней
    },
  },

  compatibilityDate: '2025-07-15',

  // Проверка доступности (axe-core), работает только в dev
  a11y: {
    enabled: import.meta.dev,
    defaultHighlight: false,
    logIssues: true,
  },

  // Генерирует .nuxt/eslint.config.mjs, который подключается в eslint.config.mjs.
  // Правила форматирования выключены: этим занимается Prettier
  eslint: {
    config: {
      stylistic: false,
    },
  },

  // https://fonts.nuxt.com/get-started/configuration
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['cyrillic', 'cyrillic-ext', 'latin', 'latin-ext'],
    },
    families: [{ name: 'Roboto', provider: 'google' }],
  },

  // Подсказки по производительности (гидрация, lazy load, Web Vitals), только в dev
  hints: {
    devtools: true,
    features: {
      hydration: true,
      lazyLoad: true,
      webVitals: true,
      thirdPartyScripts: true,
      htmlValidate: true,
    },
  },

  // https://image.nuxt.com/get-started/configuration
  image: {
    quality: 80,
    format: ['avif', 'webp'],
    densities: [1, 2],
  },
});
