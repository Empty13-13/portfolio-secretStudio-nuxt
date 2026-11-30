<script lang="ts" setup="">
  interface reviews {
    text: string;
    name: string;
    review: string;
  }

  const reviews = new Set<reviews>();
  reviews.add({
    text: "Здесь будет реальный отзыв о задаче, процессе и результате.",
    name: "Имя и компания — после согласования",
    review: "МЕСТО ДЛЯ ПОДТВЕРЖДЁННОГО ОТЗЫВА",
  });
  reviews.add({
    text: "Здесь будет реальный отзыв о совместной работе над сервисом.",
    name: "Имя и компания — после согласования",
    review: "МЕСТО ДЛЯ ПОДТВЕРЖДЁННОГО ОТЗЫВА",
  });
</script>

<template>
  <section id="reviews" class="reviews">
    <div class="reviews__container">
      <div class="reviews__body">
        <h2 class="reviews__title titleH2">04 / ОТЗЫВЫ КЛИЕНТОВ</h2>
        <div class="reviews__description descriptionH2">
          <p class="description-reviews__text">За проектами — люди.</p>
        </div>
      </div>
      <p class="description-ourService__describe describeH2">Место для опыта тех, с кем мы создаём продукты.</p>
      <div class="content-reviews">
        <div v-for="review in reviews" :key="review.text" class="block-content-reviews">
          <div class="block-content-reviews__body">
            <div class="block-content-reviews__top">
              <div class="block-content-reviews__apostrof">“</div>
              <p class="block-content-reviews__text">
                {{ review.text }}
              </p>
            </div>
            <hr />
            <div class="block-content-reviews__bottom">
              <div class="block-content-reviews__name">
                {{ review.name }}
              </div>
              <div class="block-content-reviews__review">
                {{ review.review }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
  @use "@scss/breakPoints" as *;

  .reviews {
    margin-bottom: 180px;

    &__container {
    }
    &__body {
    }
  }

  .content-reviews {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    margin-top: 66px;
    @media (max-width: $tablet) {
      grid-template-columns: 1fr;
    }
  }

  .block-content-reviews {
    background-color: #191919;

    &__body {
      padding: 26px 32px;

      @media (max-width: $mobile) {
        padding: 20px;
      }
    }

    &__top {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    hr {
      width: 100%;
      height: 1px;
      background-color: #333331;
      margin: 20px 0;
    }

    &__bottom {
    }

    &__apostrof {
      position: absolute;
      font-weight: 500;
      font-size: 83px;
      line-height: 1;
      letter-spacing: -0.04em;
      color: #81817e;
      left: -5px;
      top: -15px;

      @media (max-width: $mobile) {
        font-size: 70px;
      }
      @media (max-width: $mobileSmall) {
        font-size: 50px;
      }
    }
    &__text {
      font-size: 27px;
      line-height: 1.445;
      color: #f5f3ef;
      max-width: 75%;
      padding: 20px 0 40px 0;

      @media (max-width: $mobile) {
        font-size: 22px;
        max-width: 80%;
        padding: 10px 0;
      }
    }

    &__name {
      font-size: 16px;
      line-height: 1.38;
      color: #a4a4a1;
      margin-bottom: 17px;
      @media (max-width: $mobile) {
        font-size: 15px;
      }
    }

    &__review {
      font-family: "JetBrains Mono", serif;
      font-size: 12px;
      line-height: 1.34;
      color: #81817e;
      @media (max-width: $mobile) {
        font-size: 11px;
      }
    }
  }
</style>
