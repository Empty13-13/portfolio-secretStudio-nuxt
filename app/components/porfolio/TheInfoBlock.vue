<script lang="ts" setup="">
  defineSlots<{
    default(): any;
    title(): string;
  }>();

  withDefaults(
    defineProps<{
      styleType?: "default" | "title";
      titleClass?: string;
    }>(),
    {
      styleType: "default",
      titleClass: undefined,
    }
  );
</script>

<template>
  <div class="block-portfolio" :class="styleType">
    <h2 class="block-portfolio__title numeric" :class="titleClass">
      <slot name="title" />
    </h2>
    <hr v-if="styleType === 'default'" class="hr" />
    <div class="block-portfolio__body" :class="styleType">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use "@scss/breakPoints" as *;

  .block-portfolio {
    &.title {
      padding-top: 150px;

      @media (max-width: $pc) {
        padding-top: 130px;
      }
      @media (max-width: $tablet) {
        padding-top: 80px;
      }
      @media (max-width: $mobile) {
        padding-top: 50px;
      }
      @media (max-width: $mobileSmall) {
        padding-top: 20px;
      }
    }

    &__body {
      display: flex;
      flex-direction: column;
      gap: 30px;
      padding: 50px 0;

      &.title {
        padding: 25px 0 50px 0;
      }

      .block-portfolio__body {
        padding: 0;
      }
    }
  }
</style>
