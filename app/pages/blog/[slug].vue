<script setup lang="ts">
const route = useRoute('blog-slug');

useSeoMeta({ title: () => `Пост ${route.params.slug}` });
</script>

<template>
  <h1>Пост {{ route.params.slug }}</h1>
</template>
