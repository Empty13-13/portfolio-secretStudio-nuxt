<script setup lang="ts">
  useHead({
    title: "",
    meta: [{name: "description", content: "Разработка веб-приложений всех категорий"}],
    htmlAttrs: {
      lang: "ru",
    },
    link: [{rel: "icon", type: "image/x-icon", href: "/favicon.ico"}],
  });

  const scrollStore = useScrollStore();

  onMounted(() => {
    document.addEventListener(
      "scroll",
      () => {
        scrollStore.actualScrollY = window.scrollY;
      },
      {passive: true}
    );
  });
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style lang="scss">
  @use "@/assets/scss/style.scss";
</style>
