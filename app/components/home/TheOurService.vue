<script setup="" lang="ts">
  import AppLink from "@/components/form/AppLink.vue";

  type textType = {
    title: string;
    description: string;
    price: string;
  };

  const texts = new Set<textType>();
  texts.add({
    title: "Одностраничный сайт",
    description: "Позвольте вашему бизнесу презентовать продукт или услугу",
    price: "От 15 000₽",
  });
  texts.add({
    title: "Многостраничный сайт",
    description:
      "Позвольте вашим клиентам легко находить нужную информацию и взаимодействовать с вашим брендом на каждом этапе!",
    price: "От 40 000₽",
  });
  texts.add({
    title: "Корпоративный сайт",
    description: "Дайте вашему бизнесу официальный сайт компании, с возможность выделиться в цифровом мире!",
    price: "От 80 000₽",
  });
  texts.add({
    title: "Веб-приложение",
    description: "Позвольте вашему бизнесу расти, создавая интерактивные сервисы со сложной логикой",
    price: "От 100 000₽",
  });
  texts.add({
    title: "Telegram бот",
    description: "Дайте вашему бизнесу возможность автоматизировать общение, рассылки, платежи и многое другое",
    price: "От 10 000₽",
  });
</script>

<template>
  <section id="service" class="ourService">
    <div class="ourService__container">
      <div class="ourService__body">
        <h2 class="ourService__title titleH2">Наши услуги</h2>
        <div class="ourService__description description-ourService descriptionH2">
          <p class="description-ourService__text">Что мы делаем</p>
          <AppLink :is-arrow="true" class="description-ourService__link" href="#portfolio">Портфолио</AppLink>
        </div>
        <div class="ourService__content">
          <div v-for="item in texts" :key="item.title" class="ourService__block block-ourService">
            <div class="block-ourService__body">
              <h3 class="block-ourService__title">{{ item.title }}</h3>
              <p class="block-ourService__description">{{ item.description }}</p>
              <p class="block-ourService__text">{{ item.price }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
  @use "../../assets/scss/breakPoints" as *;

  .ourService {
    &__container {
    }

    &__body {
      padding-top: 95px;
      padding-bottom: 64px;
    }

    &__title {
    }

    &__content {
      margin-top: 60px;
    }
  }

  .description-ourService {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;

    @media (max-width: $tablet) {
      flex-direction: column;
      justify-content: flex-start;
      align-items: flex-start;
    }

    &__text {
    }

    &__link {
      margin-bottom: 8px;
      @media (max-width: $tablet) {
        display: none;
      }
    }
  }

  .block-ourService {
    position: relative;

    &::before {
      content: "";
      width: 100%;
      height: 2px;
      position: absolute;
      background: #ffffff10;
    }

    &__body {
      padding: 80px 0;
      display: grid;
      grid-template-columns: 2.2fr 0.8fr 1fr;
      justify-content: space-between;
      align-items: center;
      gap: 20px;

      @media (max-width: $pc) {
        padding: 40px 0;
      }
      @media (max-width: $tablet) {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
      }
      @media (max-width: $mobile) {
        gap: 18px;
      }
      @media (max-width: $mobileSmall) {
      }
    }

    &__title {
      font-weight: 500;
      font-size: 48px;
      line-height: 70px;

      @media (max-width: $pc) {
        font-size: 42px;
        line-height: 1;
        margin-bottom: 20px;
      }
      @media (max-width: $tablet) {
        font-size: 36px;
      }
      @media (max-width: $mobile) {
        font-size: 30px;
      }
      @media (max-width: $mobileSmall) {
        font-size: 24px;
      }
    }

    &__description {
      color: #ababab;

      @media (max-width: $mobile) {
        max-width: 230px;
      }
    }

    &__text {
      color: #ababab;
      text-wrap: balance;
      font-weight: 700;
      font-size: 18px;
      text-align: center;

      @media (max-width: $mobile) {
        max-width: 230px;
      }
    }
  }
</style>
