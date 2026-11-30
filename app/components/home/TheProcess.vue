<script lang="ts" setup="">
  import numFormatter from "~/utlis/numFormatter.ts";

  interface Step {
    title: string;
    description: string;
  }

  const steps = new Set<Step>();
  steps.add({
    title: "Разбираемся",
    description: "Обсуждаем задачу, аудиторию и ограничения. Определяем, какой результат нужен.",
  });
  steps.add({
    title: "Проектируем",
    description: "Собираем структуру и сценарии. Согласуем визуальное направление и дизайн.",
  });
  steps.add({
    title: "Разрабатываем",
    description: "Переводим дизайн в продукт. Проверяем логику, адаптивность и ключевые сценарии.",
  });
  steps.add({
    title: "Запускаем",
    description: "Тестируем и публикуем. Передаём проект и объясняем, как с ним работать.",
  });
</script>

<template>
  <section id="process" class="process">
    <div class="process__container">
      <div class="process__body">
        <h2 class="process__title titleH2">03 / ПРОЗРАЧНЫЙ ПРОЦЕСС</h2>
        <div class="process__description descriptionH2">
          <p class="description-process__text">Понятно на каждом этапе.</p>
        </div>
      </div>
      <p class="description-ourService__describe describeH2">
        От первого разговора до запуска — шаг за шагом, с общей целью.
      </p>
      <div class="content-process">
        <div v-for="(step, index) in steps" :key="step.title" class="block-content-process">
          <div class="block-content-process__num numeric">{{ numFormatter(index + 1) }}</div>
          <div class="block-content-process__title">
            {{ step.title }}
          </div>
          <div class="block-content-process__descr">
            {{ step.description }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
  @use "@scss/breakPoints" as *;

  .content-process {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 35px;
    margin-top: 80px;
    padding-bottom: 180px;

    @media (max-width: $pc) {
      gap: 25px;
      margin-top: 70px;
    }
    @media (max-width: 1150px) {
      grid-template-columns: 1fr 1fr;
    }
    @media (max-width: $tablet) {
      gap: 20px;
      margin-top: 60px;
    }
    @media (max-width: $mobile) {
      gap: 15px;
      margin-top: 30px;
    }
    @media (max-width: 550px) {
      grid-template-columns: 1fr;
    }
    @media (max-width: $mobileSmall) {
      gap: 10px;
      margin-top: 15px;
    }
  }

  .block-content-process {
    padding-top: 35px;
    position: relative;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 1px;
      background: #333331;
    }

    &__num {
      margin-bottom: 40px;

      @media (max-width: $tablet) {
        margin-bottom: 30px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 20px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 10px;
      }
    }

    &__title {
      margin-bottom: 20px;
      font-weight: 500;
      font-size: 30px;
      line-height: 1.2;
      color: #f5f3ef;
    }

    &__descr {
      font-style: normal;
      font-weight: 400;
      font-size: 21px;
      line-height: 1.57;
      color: #a4a4a1;
      text-wrap: balance;
    }
  }
</style>
