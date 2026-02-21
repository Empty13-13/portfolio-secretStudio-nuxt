<script setup="" lang="ts">
  withDefaults(
    defineProps<{
      direction?: number;
      color?: string;
      width?: number;
      height?: number;
    }>(),
    {
      direction: 0,
      color: "#231F20",
      width: 15,
      height: 0,
    }
  );
</script>

<template>
  <svg
    :width="width"
    :height="height ? height : width * 0.6"
    viewBox="0 0 15 9"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :style="`transform: rotate(${direction * 90}deg)`"
  >
    <path
      d="M14.5 4.5H0.5M14.5 4.5L10.5 0.5M14.5 4.5L10.5 8.5"
      :stroke="color"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
