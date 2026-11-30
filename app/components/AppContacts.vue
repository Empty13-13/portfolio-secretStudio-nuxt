<script setup="" lang="ts">
  import AppLink from "@/components/form/AppLink.vue";
  import {reactive} from "vue";

  defineProps<{
    isHome?: boolean;
  }>();

  const links = reactive([
    {id: 0, text: "Написать в Telegram", href: "https://t.me/Empty_ET"},
    {id: 1, text: "Отправить E-mail", href: "mailto:secretstudio.code@gmail.com"},
    {id: 2, text: "Написать в What’s App", href: "https://wa.me/79878637716?text="},
  ]);
</script>

<template>
  <section id="contacts" class="contacts">
    <div class="contacts__container">
      <div class="contacts__body">
        <h2 v-if="isHome" class="reviews__title titleH2">05 / СВЯЗЬ С НАМИ</h2>
        <h2 v-else class="contacts__title titleH2">Есть проект, который хотите обсудить?</h2>
        <div class="contacts__description description-contacts descriptionH2">
          <p class="description-contacts__text">Давайте <span>работать</span> вместе</p>
          <AppLink href="#forms" class="description-contacts__link" :is-arrow="true">Обсудить проект</AppLink>
        </div>
        <div class="contacts__content content-contacts">
          <p class="content-contacts__description">
            Можете написать нам и задавать любые вопросы, которые вас интересуют
          </p>
          <div class="content-contacts__contacts">
            <ul class="content-contacts__list">
              <li v-for="link in links" :key="link.id" class="content-contacts__item">
                <a
                  :href="link.href"
                  class="content-contacts__link"
                  onmouseenter="this.querySelector('.link').classList.add('_hover')"
                  onmouseleave="this.querySelector('.link').classList.remove('_hover')"
                  target="_blank"
                >
                  <AppLink :blank="true" :href="link.href" class="" position="center">{{ link.text }}</AppLink>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
  @use "../assets/scss/breakPoints" as *;

  .contacts {
    padding-top: 100px;
    padding-bottom: 100px;

    &__container {
    }

    &__body {
    }

    &__title {
    }

    &__content {
    }
  }

  .description-contacts {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 30px;
    margin-bottom: 143px;

    @media (max-width: $pc) {
      margin-bottom: 130px;
    }
    @media (max-width: $tablet) {
      margin-bottom: 118px;
    }
    @media (max-width: $mobile) {
      margin-bottom: 106px;
    }
    @media (max-width: $mobileSmall) {
      margin-bottom: 94px;
    }

    &__text {
      max-width: 1080px;
      flex: 0 0 800px;

      @media (max-width: 1200px) {
        flex: 0 1 550px;
      }
      @media (max-width: $tablet) {
        flex: 1 1 auto;
      }

      span {
        color: #878787;
      }
    }

    &__link {
      @media (max-width: $tablet) {
        display: none;
      }
    }
  }

  .content-contacts {
    &__description {
      font-weight: 400;
      font-size: 32px;
      line-height: 45px;
      letter-spacing: -1.28px;
      color: rgba(255, 255, 255, 0.5);
      max-width: 670px;
      margin-bottom: 125px;
      text-wrap: balance;

      @media (max-width: $pc) {
        font-size: 31px;
        line-height: 1.2;
      }
      @media (max-width: $tablet) {
        font-size: 30px;
      }
      @media (max-width: $mobile) {
        font-size: 29px;
        line-height: 1;
      }
      @media (max-width: $mobileSmall) {
        font-size: 28px;
      }
    }

    &__contacts {
      display: flex;
      width: 100%;
    }

    &__list {
      display: flex;
      flex: 1 1 auto;
      flex-wrap: wrap;
    }

    &__item {
      flex: 1 1 auto;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;

      &:nth-child(1) {
        background: #1f1f1f;
      }

      &:nth-child(2) {
        background: #2e2e2e;
      }

      &:nth-child(3) {
        background: #545454;
      }
    }

    &__link {
      flex: 1 1 auto;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 24px;
      line-height: 34px;
      letter-spacing: -0.96px;
      padding: 37px;
      cursor: pointer;
    }
  }
</style>
