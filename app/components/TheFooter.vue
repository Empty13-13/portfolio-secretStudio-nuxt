<script setup="" lang="ts"></script>

<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__body">
        <div class="footer__copyright">&lt;SecretStudio code, 2025&gt;</div>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
  .footer {
    &__container {
    }

    &__body {
      padding: 34px;
      margin-top: 20px;
      border-top: 1px solid #ffffff10;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    &__copyright {
      font-family: "JetBrains Mono", sans-serif;
      font-weight: 400;
      font-size: 14px;
      line-height: 21px;
      color: rgba(255, 255, 255, 0.5);
    }
  }
</style>
