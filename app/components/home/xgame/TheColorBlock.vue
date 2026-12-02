<script lang="ts" setup=""></script>

<template>
  <div class="color-block">
    <div class="color-block__body">
      <div class="color-block__column _text">
        <div class="color-block__top">
          <div class="color-block__reTitle numeric">01 — GAME OVERVIEW</div>
          <h3 class="color-block__title">
            Ретро-игра. <br />
            Новый контакт с брендом.
          </h3>
          <p class="color-block__description">Пройди лабиринт, собери предметы и открой награду от X-GAME.</p>
          <hr />
          <span class="color-block__info numeric">
            PAC-MAN INSPIRED<br />
            PIXEL ART / BRAND EXPERIENCE
          </span>
        </div>
        <router-link to="#game" class="color-block__link">Оригинальный экран игры →</router-link>
      </div>
      <div class="color-block__column _img">
        <NuxtPicture src="/img/portfolio/xgame/in/color-block.png" width="433px" :preload="true" loading="eager" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use "@scss/breakPoints" as *;

  .color-block {
    background-color: #142126;

    &__body {
      padding: 54px 64px;
      display: flex;
      gap: 30px;

      @media (max-width: $pc) {
        padding: 44px 54px;
      }
      @media (max-width: $tablet) {
        padding: 34px 44px;
      }
      @media (max-width: $mobile) {
        padding: 24px 34px;
      }
      @media (max-width: $mobileSmall) {
        padding: 14px 24px;
      }
    }

    &__column {
      &._text {
        margin-right: auto;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 30px;
      }

      &._img {
        @media (max-width: 1100px) {
          display: none;
        }
      }
    }

    &__top {
      display: block;
      margin-bottom: 30px;

      @media (max-width: $mobile) {
        margin-bottom: 15px;
      }
    }

    &__reTitle {
      color: #94aeb8;
      margin-bottom: 90px;

      @media (max-width: $pc) {
        margin-bottom: 80px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 60px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 50px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 40px;
      }
    }

    &__title {
      font-weight: 600;
      font-size: 64px;
      line-height: 135%;
      margin-bottom: 66px;

      @media (max-width: $pc) {
        margin-bottom: 55px;
        font-size: 54px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 40px;
        font-size: 44px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 30px;
        font-size: 34px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 20px;
        font-size: 24px;
      }
    }

    &__description {
      font-size: 26px;
      line-height: 135%;
      color: #b4c1c6;
      margin-bottom: 78px;

      @media (max-width: $pc) {
        margin-bottom: 65px;
        font-size: 24px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 51px;
        font-size: 22px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 39px;
        font-size: 20px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 27px;
        font-size: 18px;
      }
    }

    hr {
      width: 72px;
      height: 6px;
      background: #e1ff00;
      margin-bottom: 48px;

      @media (max-width: $pc) {
        margin-bottom: 40px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 31px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 23px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 15px;
      }
    }

    &__info {
      color: #94aeb8;
    }

    &__link {
      @media (max-width: $mobile) {
        margin-bottom: 10px;
      }
    }
  }
</style>
