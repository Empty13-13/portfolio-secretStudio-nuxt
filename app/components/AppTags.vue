<script setup="">
defineProps({
  tags:{
    type:Array,
    required:false,
  },
})
</script>

<template>
  <ul v-if="tags" class="tags">
    <li
        v-for="tag in tags"
        key="tag"
    >
      <a class="tag">
        {{ tag }}
      </a>
    </li>
  </ul>
</template>

<style lang="scss" scoped>

</style>