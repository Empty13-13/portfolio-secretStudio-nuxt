<script lang="ts" setup="">
  import TheDescription from "~/components/porfolio/TheDescription.vue";
  import TheInfoBlock from "~/components/porfolio/TheInfoBlock.vue";
  import AppInnerImage from "~/components/AppInnerImage.vue";
  import TheOtherProjects from "~/components/porfolio/TheOtherProjects.vue";
  import type {ProjectType} from "~~/interfaces/project.interface.ts";

  const projectStore = useProjectStore();

  definePageMeta({
    layout: false,
  });

  const project = projectStore.list[5] as ProjectType;

  useHead({
    title: project.title,
    meta: [{name: "description", content: "Разработка веб-приложений всех категорий"}],
    htmlAttrs: {
      lang: "ru",
    },
  });
</script>

<template>
  <NuxtLayout name="portfolio">
    <template #description>
      <TheDescription :project="project" />
    </template>
    <template #otherProjects>
      <TheOtherProjects :actual-index="project.id" />
    </template>

    <div class="portfolio__body">
      <TheInfoBlock>
        <template #title>01 / ПРЕЗЕНТАЦИЯ ПРОЕКТА</template>
        <template #default>
          <AppInnerImage
            img-src="/img/portfolio/bunkerOnline/in/1.jpg"
            img-src-wrapper="/img/portfolio/bunkerOnline/in/wrapperClassic.jpg"
            main-description="Обзор магазинов: статусы, контакты и быстрый переход к управлению."
            width="1460"
            height="850"
            :preload="true"
            loading="eager"
            type="cropDown"
            :wrapper-crop="{
              left: 138,
              top: 0,
              width: 1920,
              height: 2167,
            }"
            background-color="transparent"
          />
          <div class="numeric fz14">Игровой интерфейс и его элементы</div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>02 / Масштаб проекта</template>
        <template #default>
          <div class="difficult">
            <h3 class="difficult__title">Масштаб в цифрах</h3>
            <hr class="hr" />
            <div class="difficult__numbers">
              <div class="gamers-difficult">
                <span class="gamers-difficult__num">1 000 000+</span>
                <p class="gamers-difficult__description">Зарегистрированных игроков</p>
              </div>
              <div class="games-difficult">
                <hr class="hr" />
                <span class="games-difficult__num">300 000+</span>
                <p class="games-difficult__description">Сыгранных игр</p>
              </div>
            </div>
            <hr class="hr" />
            <div class="descriptions-difficult">
              <div class="descriptions-difficult__column">
                <div class="descriptions-difficult__title">С нуля</div>
                <div class="descriptions-difficult__description">Полный цикл создания продукта</div>
              </div>
              <div class="descriptions-difficult__column">
                <div class="descriptions-difficult__title">Real-time</div>
                <div class="descriptions-difficult__description">Многопользовательское взаимодействие</div>
              </div>
            </div>
          </div>
        </template>
      </TheInfoBlock>
    </div>
  </NuxtLayout>
</template>

<style scoped lang="scss">
  @use "@scss/cores/portflio" as *;
  @use "@scss/breakPoints" as *;
  @use "@scss/base/mixins" as *;

  .difficult {
    &__title {
      font-weight: 600;
      font-size: 70px;
      line-height: 1.057;
      letter-spacing: -0.04em;
      margin-top: -40px;
      margin-bottom: 65px;

      @include adaptiveValue("font-size", 70, 35);

      @media (max-width: $pc) {
        margin-bottom: 55px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 45px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 35px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 25px;
      }
    }

    &__numbers {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 60px;
      padding: 5px 0 35px 0;

      @media (max-width: $pc) {
        gap: 30px;
      }
      @media (max-width: $tablet) {
        flex-direction: column;
        align-items: inherit;
        gap: 5px;
        padding: 0 0 20px 0;
      }
    }

    .gamers-difficult {
      &__num {
        font-weight: 600;
        font-size: 162px;
        line-height: 1.0617;
        letter-spacing: -0.04em;
        margin-bottom: 4px;

        @media (max-width: 1500px) {
          @include adaptiveValue("font-size", 140, 58);
        }
      }

      &__description {
        font-size: 29px;
        line-height: 1.414;
        color: #cdcdcd;

        @media (max-width: 1500px) {
          @include adaptiveValue("font-size", 26, 16);
        }
      }
    }

    .games-difficult {
      position: relative;
      padding: 11px 45px 20px 45px;

      @media (max-width: $pc) {
        padding: 11px 40px 19px 40px;
      }
      @media (max-width: $tablet) {
        padding: 11px 40px 16px 0;
      }
      @media (max-width: $mobile) {
        padding: 0;
      }

      hr {
        @media (min-width: $tablet) {
          position: absolute;
          left: 0;
          top: 0;
          width: 1px;
          height: 100%;
          margin: 0 40px 0 0;
        }
        @media (max-width: $tablet) {
          display: none;
        }
        @media (max-width: $mobile) {
          display: block;
        }
      }

      &__num {
        font-weight: 600;
        font-size: 92px;
        line-height: 107%;
        letter-spacing: -0.04em;
        margin-bottom: 16px;

        @media (max-width: 1500px) {
          @include adaptiveValue("font-size", 80, 45);
        }
      }

      &__description {
        font-size: 29px;
        line-height: 141%;
        color: #cdcdcd;

        @media (max-width: 1500px) {
          @include adaptiveValue("font-size", 26, 16);
        }
      }
    }

    .descriptions-difficult {
      display: flex;
      justify-content: space-between;
      gap: 60px;

      @media (max-width: $pc) {
        gap: 30px;
      }
      @media (max-width: $tablet) {
        align-items: flex-start;
        flex-wrap: wrap;
      }
      @media (max-width: $mobileSmall) {
        gap: 20px;
      }

      &__column {
        flex: 0 1 48%;

        @media (max-width: $tablet) {
          flex: 1 1 auto;
        }
      }

      &__title {
        font-weight: 600;
        font-size: 48px;
        line-height: 106%;
        letter-spacing: -0.04em;
        margin-bottom: 12px;

        @media (max-width: 1500px) {
          @include adaptiveValue("font-size", 46, 23);
        }

        @media (max-width: $pc) {
          margin-bottom: 10px;
        }
        @media (max-width: $tablet) {
          margin-bottom: 8px;
        }
        @media (max-width: $mobile) {
          margin-bottom: 6px;
        }
        @media (max-width: $mobileSmall) {
          margin-bottom: 4px;
        }
      }

      &__description {
        font-size: 24px;
        line-height: 142%;
        color: #b8b8b8;

        @media (max-width: 1500px) {
          @include adaptiveValue("font-size", 23, 16);
        }
      }
    }
  }
</style>
