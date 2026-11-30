<script setup="" lang="ts">
  import TheOurService from "~/components/home/TheOurService.vue";
  import TheOurWorks from "~/components/home/TheOurWorks.vue";
  import TheWelcome from "~/components/home/TheWelcome.vue";
  import TheProcess from "~/components/home/TheProcess.vue";
  import TheReviews from "~/components/home/TheReviews.vue";
</script>

<template>
  <main>
    <TheWelcome />
    <TheOurWorks />
    <TheOurService />
    <TheProcess />
    <TheReviews />
    <AppContacts :is-home="true" />
  </main>
</template>

<style lang="scss" scoped></style>
