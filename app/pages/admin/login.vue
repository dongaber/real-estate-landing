<script setup lang="ts">
import { FetchError } from 'ofetch';

definePageMeta({ layout: 'auth' });

useSeoMeta({ title: 'Вход в админку' });

const route = useRoute();
const { fetch: refreshSession } = useUserSession();

const form = reactive({ login: '', password: '' });
const error = ref('');
const pending = ref(false);

// Возвращаем только внутрь админки, чтобы ссылкой нельзя было увести на чужой сайт
function redirectTarget() {
  const redirect = route.query.redirect;
  return typeof redirect === 'string' && redirect.startsWith('/admin') ? redirect : '/admin';
}

async function submit() {
  error.value = '';
  pending.value = true;

  try {
    await $fetch('/api/auth/login', { method: 'POST', body: form });
    await refreshSession();
    await navigateTo(redirectTarget(), { replace: true });
  } catch (e) {
    const status = e instanceof FetchError ? e.statusCode : undefined;
    error.value =
      status === 401
        ? 'Неверный логин или пароль'
        : status === 429
          ? 'Слишком много попыток. Попробуйте позже'
          : 'Не удалось войти. Попробуйте ещё раз';
  } finally {
    pending.value = false;
  }
}
</script>

<template>
  <section>
    <h1>Вход в админку</h1>

    <form novalidate @submit.prevent="submit">
      <div>
        <label for="login">Логин</label>
        <input
          id="login"
          v-model="form.login"
          name="login"
          type="text"
          autocomplete="username"
          required
        />
      </div>

      <div>
        <label for="password">Пароль</label>
        <input
          id="password"
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          required
        />
      </div>

      <p v-if="error" role="alert">{{ error }}</p>

      <button type="submit" :disabled="pending">
        {{ pending ? 'Входим…' : 'Войти' }}
      </button>
    </form>
  </section>
</template>
