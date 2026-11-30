<script setup="" lang="ts">
  import AppContacts from "~/components/AppContacts.vue";
</script>

<template>
  <div>
    <TheHeader />
    <div>
      <slot name="description" />
      <div class="portfolio__container">
        <slot />
      </div>
    </div>
    <slot name="otherProjects" />
    <AppContacts />
    <TheFooter />
  </div>
</template>

<style lang="scss"></style>
