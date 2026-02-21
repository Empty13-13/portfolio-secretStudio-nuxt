<script setup lang="ts">
useHead({
  title: "Веб-студия Secret Code",
  meta: [{name: "description", content: "Разработка веб-приложений всех категорий"}],
  htmlAttrs: {
    lang: "ru",
  },
  link: [{rel: "icon", type: "image/x-icon", href: "/favicon.ico"}],
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage/>
    </NuxtLayout>
  </div>
</template>
