<script lang="ts" setup="">
  const isFocused = ref(false);

  const handleGameMessage = (event: MessageEvent) => {
    if (event.origin !== window.location.origin) {
      return;
    }

    if (event.data === "game-focus") {
      document.body.style.overflow = "hidden";
      isFocused.value = true;
    }

    if (event.data === "game-blur") {
      document.body.style.overflow = "";
      isFocused.value = false;
    }
  };

  onMounted(() => {
    window.addEventListener("message", handleGameMessage);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("message", handleGameMessage);
    isFocused.value = false;
    document.body.style.overflow = "";
  });
</script>

<template>
  <div class="game" :class="{focused: isFocused}">
    <div class="game__top">
      <div class="game__title numeric fz16">X-GAME / TELEGRAM MINI APP</div>
    </div>
    <div class="game__iframe">
      <iframe src="/game/index.html" class="game-frame" title="Mini Game" />
    </div>
    <hr class="game__hr hr" />
  </div>
</template>

<style scoped lang="scss">
  .game {
    background-color: #142126;
    border: 1px solid transparent;

    &.focused {
      border: 1px solid white;
    }

    &__top {
      padding: 23px 32px;
      background-color: #1b2c33;
    }
    &__title {
    }

    &__iframe {
      width: 100%;
      height: 600px;

      iframe {
        width: 100%;
        height: 100%;
      }
    }

    &__hr {
      background-color: #34494f;
      width: calc(100% - 64px);
      margin: 23px 32px;
    }
  }
</style>
