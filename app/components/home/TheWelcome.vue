<script setup="">
import AppLink from "@/components/form/AppLink.vue";
</script>

<template>
  <section id="welcome" class="welcome">
    <div class="welcome__container">
      <div class="welcome__body">
        <p class="welcome__whatWeDo">
          Создание веб сайтов, веб приложений и телеграмм ботов
        </p>
        <div class="welcome__bottom bottom-welcome">
          <p class="bottom-welcome__whoWork">
            Website Designer<br>
            <span>and</span> Website Developer
          </p>
          <AppLink href="#portfolio" :is-arrow="true">Портфолио</AppLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use "../../assets/scss/colors" as *;
@use "../../assets/scss/breakPoints" as *;

.welcome {
  width      : 100vw;
  height     : 100vh;
  min-width  : 100vw;
  max-height : 900px;
  min-height : 700px;

  &__container {
    height : 100%;
  }

  &__body {
    position : relative;
    height   : 100%;
  }

  &__whatWeDo {
    position    : absolute;
    //top: 29.5%;
    top         : calc(11.6% + 90px);
    font-family : "JetBrains Mono", serif;
    font-weight : 400;
    font-size   : 50px;
    line-height : 57px;
    color       : $grayColor;
    text-wrap   : balance;
    max-width   : 860px;

    @media (max-width : $pc) {
      font-size : 45px;
    }
    @media (max-width : $tablet) {
      position    : relative;
      top         : 90px;
      font-size   : 39px;
      line-height : 1;
    }
    @media (max-width : $mobile) {
      font-size : 33px;
    }
    @media (max-width : $mobileSmall) {
      font-size : 28px;
    }
  }

  &__bottom {
    position : absolute;
    bottom   : 13.8%;
    left     : 0;
  }
}

.bottom-welcome {
  display         : flex;
  align-items     : flex-end;
  justify-content : space-between;
  gap             : 30px;
  width           : 100%;

  @media (max-width : $tablet) {
    flex-direction  : column;
    justify-content : flex-start;
    align-items     : flex-start;
  }

  &__whoWork {
    font-weight    : 600;
    font-size      : 104px;
    line-height    : 109px;
    letter-spacing : -5.2px;
    text-wrap      : balance;
    display        : inline-block;

    @media (max-width : $pc) {
      font-size      : 89px;
      line-height    : 1;
      letter-spacing : 0;
    }
    @media (max-width : $tablet) {
      font-size : 74px;
    }
    @media (max-width : $mobile) {
      font-size : 59px;
    }
    @media (max-width : $mobileSmall) {
      font-size : 44px;
    }

    span {
      color : $grayColor;
    }
  }

  &::after {
    content    : "";
    position   : absolute;
    left       : 0;
    bottom     : -35px;
    width      : 100%;
    height     : 1px;
    background : #FFFFFF10;
  }
}
</style>