<script lang="ts" setup="">
  import TheDescription from "~/components/porfolio/TheDescription.vue";
  import TheInfoBlock from "~/components/porfolio/TheInfoBlock.vue";
  import AppInnerImage from "~/components/AppInnerImage.vue";
  import TheOtherProjects from "~/components/porfolio/TheOtherProjects.vue";
  import type {ProjectType} from "~~/interfaces/project.interface.ts";
  import numFormatter from "~/utlis/numFormatter.ts";
  import StepArrow from "~/assets/svg/stepArrow.svg";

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

  const cycleSteps = [
    "Идея",
    "Продуктовое проектирование",
    "Системный анализ",
    "Игровые механики",
    "UX/UI",
    "Разработка",
    "Развитие",
  ];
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
            <h3 class="difficult__title mainTitle">Масштаб в цифрах</h3>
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
      <TheInfoBlock>
        <template #title>03 / Продуктовое проектирование</template>
        <template #default>
          <div class="designProject">
            <div class="top-designProject">
              <div class="top-designProject__column">
                <h3 class="top-designProject__title mainTitle">Начали не с дизайна, а с логики продукта</h3>
                <p class="top-designProject__client">
                  Заказчик пришёл с идеей онлайн-версии настольной игры. Jazz Code адаптировала правила и спроектировала
                  самостоятельную платформу.
                </p>
              </div>
              <div class="top-designProject__column">
                <p class="top-designProject__description">
                  Перед командой стояла задача не просто перенести настольную игру в цифровую среду, а создать
                  самостоятельный многопользовательский продукт с продуманной игровой логикой, собственной экономикой,
                  пользовательским контентом и возможностями дальнейшего развития.
                </p>
              </div>
            </div>
            <div class="designProject__info">
              <div class="cycle-designProject">
                <h3 class="cycle-designProject__title numeric fz14">ПОЛНЫЙ ЦИКЛ СОЗДАНИЯ ПРОДУКТА</h3>
                <div class="cycle-designProject__content">
                  <div v-for="(stepName, index) in cycleSteps" :key="stepName" class="block-cycle-designProject">
                    <hr class="hr" />
                    <div class="block-cycle-designProject__num numeric fz14">
                      {{ numFormatter(index + 1) }}
                    </div>
                    <div class="block-cycle-designProject__name">
                      {{ stepName }}
                    </div>
                    <div class="block-cycle-designProject__arrow">
                      <StepArrow />
                    </div>
                  </div>
                </div>
              </div>
              <div class="info-designProject">
                <div class="info-designProject__texts">
                  <p class="info-designProject__description _pc">
                    Мы сформировали структуру платформы, спроектировали взаимодействие пользователей, определили игровые
                    сценарии и разработали новые механики, расширяющие возможности оригинальной настольной игры.
                  </p>
                  <h4 class="info-designProject__title numeric fz14 _pc">АНАЛИТИКА И ПРОЕКТИРОВАНИЕ</h4>
                  <p class="info-designProject__description2 _pc">
                    Бизнес-анализ, системный анализ и проектирование базы данных.
                  </p>
                </div>
                <div class="info-designProject__image">
                  <p class="info-designProject__description _mobile">
                    Мы сформировали структуру платформы, спроектировали взаимодействие пользователей, определили игровые
                    сценарии и разработали новые механики, расширяющие возможности оригинальной настольной игры.
                  </p>
                  <AppInnerImage
                    img-src="/img/portfolio/bunkerOnline/in/3.png"
                    width="848"
                    height="438"
                    :without-background="true"
                  />
                  <h4 class="info-designProject__title numeric fz14 _mobile">АНАЛИТИКА И ПРОЕКТИРОВАНИЕ</h4>
                  <p class="info-designProject__description2 _mobile">
                    Бизнес-анализ, системный анализ и проектирование базы данных.
                  </p>
                </div>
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

  .mainTitle {
    font-weight: 600;
    font-size: 70px;
    line-height: 1.057;
    letter-spacing: -0.04em;
    margin-top: -40px;

    @include adaptiveValue("font-size", 70, 35);
  }

  .difficult {
    &__title {
      margin-bottom: 65px;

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

  .designProject {
    display: flex;
    flex-direction: column;
    gap: 64px;

    @media (max-width: $tablet) {
      gap: 60px;
    }
    @media (max-width: $mobile) {
      gap: 20px;
    }

    .top-designProject {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 60px;

      @media (max-width: $pc) {
        gap: 50px;
      }
      @media (max-width: $tablet) {
        gap: 40px;
      }
      @media (max-width: $mobile) {
        gap: 30px;
        grid-template-columns: 1fr;
      }
      @media (max-width: $mobileSmall) {
        gap: 20px;
      }

      &__column {
      }

      &__title {
        margin-bottom: 58px;

        @media (max-width: $pc) {
          margin-bottom: 50px;
        }
        @media (max-width: $tablet) {
          margin-bottom: 40px;
        }
        @media (max-width: $mobile) {
          margin-bottom: 30px;
        }
        @media (max-width: $mobileSmall) {
          margin-bottom: 20px;
        }
      }

      &__client {
        font-size: 24px;
        line-height: 142%;
        color: #b8b8b8;

        @media (max-width: $pc) {
          font-size: 22px;
        }
        @media (max-width: $tablet) {
          font-size: 20px;
        }
        @media (max-width: $mobile) {
          font-size: 18px;
        }
        @media (max-width: $mobileSmall) {
          font-size: 16px;
        }
      }

      &__description {
        font-size: 24px;
        line-height: 142%;
        color: #b8b8b8;

        max-width: 458px;
        margin-left: auto;

        @media (max-width: $pc) {
          font-size: 22px;
        }
        @media (max-width: $tablet) {
          font-size: 20px;
        }
        @media (max-width: $mobile) {
          max-width: none;
          margin: 0;
          font-size: 18px;
        }
        @media (max-width: $mobileSmall) {
          font-size: 16px;
        }
      }
    }

    &__info {
      display: flex;
      flex-direction: column;
      gap: 60px;

      @media (max-width: $tablet) {
        display: grid;
        grid-template-columns: 1fr 1.5fr;
        gap: 25px;
      }
      @media (max-width: $mobile) {
        grid-template-columns: 1fr;
        gap: 20px;
      }
    }

    .cycle-designProject {
      &__title {
        margin-bottom: 24px;

        @media (max-width: $tablet) {
          margin-bottom: 8px;
        }
      }

      &__content {
        display: flex;
        flex-wrap: wrap;
        gap: 18px;

        @media (max-width: $tablet) {
          gap: 0;
          flex-direction: column;
          justify-content: center;
        }
      }

      .block-cycle-designProject {
        display: flex;
        flex-direction: column;
        flex: 0 1 193px;
        position: relative;

        @media (max-width: $tablet) {
          flex: 1 1 auto;
          flex-direction: row;
          gap: 17px;
          position: relative;
          padding: 10px 0 9px 0;
        }

        & > hr {
          margin-right: 13px;

          @media (max-width: $tablet) {
            position: absolute;
            left: 0;
            top: 0;
            margin: 0;
          }
        }

        &__num {
          margin-bottom: 9px;

          @media (max-width: $tablet) {
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        }

        &__name {
          font-weight: 600;
          font-size: 20px;
          line-height: 105%;
          letter-spacing: -0.04em;
          color: #f0f0f0;

          @media (max-width: $tablet) {
            font-size: 17px;
            max-width: 145px;
          }
          @media (max-width: $mobile) {
            font-size: 16px;
            max-width: none;
          }
        }

        &__arrow {
          position: absolute;
          right: 0;
          top: 30px;

          svg {
            width: 8px;
            opacity: 0.7;
          }

          @media (max-width: $tablet) {
            top: 50%;
            transform: translateY(-50%);
          }
          @media (max-width: $mobile) {
            display: none;
          }
        }

        &:last-child {
          .block-cycle-designProject__arrow {
            display: none;
          }
        }
      }
    }
  }

  .info-designProject {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 110px;

    @media (max-width: $tablet) {
      grid-template-columns: 1fr;
      gap: 0;
    }

    &__texts {
    }

    &__image {
    }

    &__description {
      font-size: 24px;
      line-height: 142%;
      color: #b8b8b8;
      margin-bottom: 60px;

      @media (max-width: $pc) {
        font-size: 21px;
        margin-bottom: 50px;
      }
      @media (max-width: $tablet) {
        font-size: 17px;
        margin-bottom: 13px;
      }
      @media (max-width: $mobile) {
        font-size: 16px;
        margin-bottom: 20px;
      }

      &._pc {
        @media (max-width: $tablet) {
          display: none;
        }
      }
      &._mobile {
        @media (min-width: $tablet) {
          display: none;
        }
      }
    }

    &__title {
      margin-bottom: 16px;

      @media (max-width: $pc) {
        margin-bottom: 10px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 5px;
        margin-top: 20px;
      }

      &._pc {
        @media (max-width: $tablet) {
          display: none;
        }
      }
      &._mobile {
        @media (min-width: $tablet) {
          display: none;
        }
      }
    }

    &__description2 {
      font-size: 20px;
      line-height: 145%;
      color: #b8b8b8;

      @media (max-width: $pc) {
        font-size: 19px;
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

      &._pc {
        @media (max-width: $tablet) {
          display: none;
        }
      }
      &._mobile {
        @media (min-width: $tablet) {
          display: none;
        }
      }
    }
  }
</style>
