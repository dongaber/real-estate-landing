<script setup lang="ts">
const route = useRoute('catalog-slug');

useSeoMeta({ title: () => `Объект ${route.params.slug}` });
</script>

<template>
  <h1>Объект {{ route.params.slug }}</h1>
</template>
