<script setup="" lang="ts">
import type {TagType} from "~~/interfaces/tag.interface";

defineProps<{ tags:TagType[] }>()
</script>

<template>
  <ul v-if="tags" class="tags">
    <li
        v-for="tag in tags"
        :key="tag"
    >
      <a class="tag">
        {{ tag }}
      </a>
    </li>
  </ul>
</template>

<style lang="scss" scoped>

</style>