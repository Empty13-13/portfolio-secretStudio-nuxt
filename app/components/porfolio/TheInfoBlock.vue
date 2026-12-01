<script lang="ts" setup="">
  defineSlots<{
    default(): any;
    title(): string;
  }>();
</script>

<template>
  <div class="block-portfolio">
    <h2 class="block-portfolio__title numeric">
      <slot name="title" />
    </h2>
    <hr class="hr" />
    <div class="block-portfolio__body">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
  .block-portfolio {
    &__body {
      display: flex;
      flex-direction: column;
      gap: 30px;
      padding: 50px 0;

      .block-portfolio__body {
        padding: 0;
      }
    }
  }
</style>
