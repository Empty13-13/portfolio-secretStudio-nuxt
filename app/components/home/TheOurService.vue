<script setup="" lang="ts">
  import AppLink from "@/components/form/AppLink.vue";

  type textType = {
    title: string;
    miniDescribe: string;
    description: string;
    tags: string;
  };

  const texts = new Set<textType>();
  texts.add({
    title: "Одностраничный сайт",
    miniDescribe: "Запустить продукт или предложение",
    description: "Лендинг с ясной структурой: от первого знакомства до заявки. Один продукт — один точный фокус.",
    tags: "Структура / Дизайн / Разработка",
  });
  texts.add({
    title: "Многостраничный сайт",
    miniDescribe: "Рассказать о бизнесе подробнее",
    description: "Продуманная навигация, услуги и контент. Чтобы посетитель быстро находил нужное.",
    tags: "Архитектура / UX/UI / Разработка",
  });
  texts.add({
    title: "Корпоративный сайт",
    miniDescribe: "Выстроить доверие к компании",
    description:
      "Единый образ бренда, команда, экспертиза и кейсы. Всё, что помогает принять решение о сотрудничестве.",
    tags: "Бренд / Контент / Разработка",
  });
  texts.add({
    title: "Веб-приложение",
    miniDescribe: "Превратить идею в цифровой продукт",
    description: "Интерфейсы и логика для сервисов. От пользовательского сценария до реализации.",
    tags: "UX/UI / Frontend / Backend",
  });
  texts.add({
    title: "Telegram-боты",
    miniDescribe: "Упростить повторяющиеся задачи",
    description: "Боты для заявок, общения и автоматизации. Нужный сценарий — в привычном мессенджере.",
    tags: "Сценарии / Интеграции / Разработка",
  });

  const numFormatter = new Intl.NumberFormat("ru", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  });
</script>

<template>
  <section id="service" class="ourService">
    <div class="ourService__container">
      <div class="ourService__body">
        <h2 class="ourService__title titleH2">02 / ЧТО МЫ ДЕЛАЕМ</h2>
        <div class="ourService__description description-ourService descriptionH2">
          <p class="description-ourService__text">
            Не просто сайт.<br />
            Решение вашей задачи.
          </p>
        </div>
        <p class="description-ourService__describe describeH2">
          Подбираем формат под продукт, аудиторию и сценарий - а не наоборот.
        </p>
        <div class="ourService__content">
          <div v-for="(item, index) in texts" :key="item.title" class="ourService__block block-ourService">
            <div class="block-ourService__body">
              <span class="block-ourService__num">{{ numFormatter.format(index + 1) }}</span>
              <div class="block-ourService__column">
                <h3 class="block-ourService__title">{{ item.title }}</h3>
                <h3 class="block-ourService__miniDesc">{{ item.miniDescribe }}</h3>
              </div>
              <div class="block-ourService__column">
                <p class="block-ourService__description">{{ item.description }}</p>
                <p class="block-ourService__tags">{{ item.tags }}</p>
              </div>
              <AppLink :is-arrow="true" href="#portfolio" style="min-height: 28px" />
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
      grid-template-columns: 70px 1fr 1fr 40px;
      justify-content: space-between;
      align-items: flex-start;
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
    }

    &__column {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    &__num {
      font-family: "JetBrains Mono", serif;
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 22px;
      color: #81817e;
    }

    &__title {
      font-style: normal;
      font-weight: 500;
      font-size: 35px;
      line-height: 1.1;
      color: #f5f3ef;

      @media (max-width: $pc) {
        font-size: 32px;
        line-height: 1;
      }
      @media (max-width: $tablet) {
        font-size: 29px;
      }
      @media (max-width: $mobile) {
        font-size: 26px;
      }
      @media (max-width: $mobileSmall) {
        font-size: 24px;
      }
    }

    &__miniDesc {
      font-style: normal;
      font-weight: 400;
      font-size: 19px;
      line-height: 1.5;
      color: #a4a4a1;

      @media (max-width: $pc) {
        font-size: 18px;
      }
      @media (max-width: $tablet) {
        font-size: 17px;
      }
      @media (max-width: $mobile) {
        font-size: 16px;
      }
      @media (max-width: $mobileSmall) {
        font-size: 15px;
      }
    }

    &__description {
      font-size: 22px;
      line-height: 1.3;
      color: #a4a4a1;
      //padding-right: 10px;
      text-wrap: balance;

      @media (max-width: $mobile) {
        max-width: 230px;
      }
    }

    &__tags {
      font-size: 14px;
      line-height: 1.36;
      color: #81817e;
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
