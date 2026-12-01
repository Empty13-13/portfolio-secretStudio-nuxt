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

  const project = projectStore.list[2] as ProjectType;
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
      <AppInnerImage
        img-src="/img/portfolio/solbreakfast/in/1.png"
        width="100%"
        height="733"
        :preload="true"
        loading="eager"
        class="portfolio__mainImg"
      />

      <TheInfoBlock>
        <template #title>01 / ЗАДАЧА</template>
        <template #default>
          <div class="portfolio__row">
            <div class="portfolio__title titlePortfolio">Цифровое искусство. Живой характер.</div>
            <div class="portfolio__column">
              <p class="portfolio__description">
                SOLBREAKFAST — NFT-проект на Solana, в котором привычный завтрак становится частью необычного
                иллюстрированного мира.
              </p>
              <div class="portfolio__miniBlock">
                <h3 class="portfolio__title2">Что должен передать сайт</h3>
                <p class="portfolio__description">
                  Познакомить с коллекцией, раскрыть детали сцен и показать, как искусство проекта живёт за пределами
                  самого лендинга. При этом интерфейс не должен спорить с насыщенными иллюстрациями.
                </p>
              </div>
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>02 / ПОДХОД</template>
        <template #default>
          <div class="portfolio__row">
            <div class="portfolio__title titlePortfolio">От первого впечатления к деталям коллекции</div>
            <p class="portfolio__description">
              История строится вокруг самих работ: сначала — знакомство с миром, затем — коллекция и её применение.
            </p>
          </div>
          <div class="portfolio__row wrap">
            <TheInfoBlock style="flex: 1 0 30%">
              <template #title>01</template>
              <template #default>
                <div class="portfolio__title2">Заинтересовать</div>
                <p class="portfolio__description2">Погрузить в атмосферу через большую иллюстрированную сцену.</p>
              </template>
            </TheInfoBlock>
            <TheInfoBlock style="flex: 1 0 30%">
              <template #title>02</template>
              <template #default>
                <div class="portfolio__title2">Раскрыть</div>
                <p class="portfolio__description2">Показать разнообразие сюжетов и характер отдельных работ.</p>
              </template>
            </TheInfoBlock>
            <TheInfoBlock style="flex: 1 0 30%">
              <template #title>03</template>
              <template #default>
                <div class="portfolio__title2" style="font-size: 26px">Продолжить историю</div>
                <p class="portfolio__description2">Связать коллекцию с соцсетями и культурой NFT-сообщества.</p>
              </template>
            </TheInfoBlock>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>03 / ДИЗАЙН-РЕШЕНИЯ</template>
        <template #default>
          <div class="portfolio__row">
            <div class="portfolio__title titlePortfolio">Иллюстрации - в центре внимания</div>
            <div class="portfolio__column">
              <p class="portfolio__description">
                Нейтральная типографика, белая плоскость сайта и крупный масштаб изображений оставляют главный акцент на
                арте. Три сцены рядом показывают разные сюжеты одной коллекции.
              </p>
              <p class="numeric">КОЛЛЕКЦИЯ / КРУПНЫЙ ПЛАН / МИНИМУМ ШУМА</p>
            </div>
          </div>
          <AppInnerImage
            img-src="/img/portfolio/solbreakfast/in/2.png"
            img-src-wrapper="/img/portfolio/solbreakfast/in/2wrapper.png"
            style="margin-top: 40px; margin-bottom: 120px"
          />

          <div class="portfolio__row">
            <div class="portfolio__title titlePortfolio">Искусство за пределами сайта</div>
            <p class="portfolio__description">
              Сцены продолжают жить в шапках Twitter: широкий формат 3:1 превращает работу в часть личного профиля.
              Примеры в реальном окружении объясняют этот сценарий нагляднее, чем отдельный арт.
            </p>
          </div>
          <p class="numeric">ПРИМЕНЕНИЕ / СОЦИАЛЬНЫЙ ПРОФИЛЬ</p>
          <AppInnerImage
            img-src="/img/portfolio/solbreakfast/in/3.png"
            style="margin-top: 40px; margin-bottom: 120px"
          />

          <div class="portfolio__row">
            <div class="portfolio__title titlePortfolio">Детали, которые хочется рассматривать</div>
            <p class="portfolio__description">
              В сценах спрятаны отсылки к известным NFT-коллекциям. Отдельный экран с узнаваемыми знаками раскрывает
              этот слой проекта и даёт ещё один повод вернуться к иллюстрациям.
            </p>
          </div>
          <p class="numeric">EASTER EGGS / КОНТЕКСТ СООБЩЕСТВА</p>
          <AppInnerImage
            img-src="/img/portfolio/solbreakfast/in/4.png"
            img-src-wrapper="/img/portfolio/solbreakfast/in/4wrapper.png"
            style="margin-top: 40px; margin-bottom: 120px"
          />
        </template>
      </TheInfoBlock>

      <TheInfoBlock>
        <template #title>04 / АДАПТИВ</template>
        <template #default>
          <div class="portfolio__row">
            <div class="portfolio__title titlePortfolio">Тот же характер. Другой масштаб.</div>
            <div class="portfolio__column">
              <p class="portfolio__description">
                На узком экране сохраняются белая основа, типографическая иерархия и акцент на арте. Компоновка
                становится вертикальной, а сцены остаются главным визуальным ориентиром.
              </p>
              <p class="numeric">КОЛЛЕКЦИЯ / ГЛАВНЫЙ ЭКРАН / СОЦСЕТИ</p>
            </div>
          </div>
          <AppInnerImage
            img1="/img/portfolio/solbreakfast/in/6.png"
            img2="/img/portfolio/solbreakfast/in/6.png"
            img3="/img/portfolio/solbreakfast/in/6.png"
            :is-mobile="true"
            img-src-wrapper="/img/portfolio/solbreakfast/in/adaptWrapper.png"
            style="margin-top: 40px; margin-bottom: 120px"
          />
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>05 / ИТОГ</template>
        <template #default>
          <div class="portfolio__row" style="position: relative">
            <div class="portfolio__wrapper wrapper">
              <NuxtPicture quality="70" loading="lazy" src="/img/portfolio/solbreakfast/in/resultWrapper.png" />
            </div>
            <div class="portfolio__title titlePortfolio">Не просто витрина NFT, а знакомство с миром SOLBREAKFAST.</div>
            <p class="portfolio__description">
              Лендинг объединяет коллекцию, сценарий использования арта и культурные отсылки в одной визуальной истории.
              Интерфейс остаётся сдержанным, чтобы характер проекта раскрывался через сами работы.
            </p>
          </div>
          <hr class="hr" />
          <div class="portfolio__row">
            <div class="portfolio__column">
              <div class="portfolio__title2">Выразительный образ</div>
              <p class="portfolio__description">Иллюстрации задают настроение и делают проект узнаваемым.</p>
            </div>
            <div class="portfolio__column">
              <div class="portfolio__title2">Понятная подача</div>
              <p class="portfolio__description">Каждый экран раскрывает отдельную сторону коллекции.</p>
            </div>
            <div class="portfolio__column">
              <div class="portfolio__title2">Единый визуальный язык</div>
              <p class="portfolio__description">Десктоп и мобильная версия сохраняют характер проекта.</p>
            </div>
          </div>
          <hr class="hr" />
          <div class="portfolio__row">
            <div class="titleH2">SOLBREAKFAST</div>
            <div class="numeric">NFT / WEB-DESIGN / 2024</div>
          </div>
        </template>
      </TheInfoBlock>
    </div>
  </NuxtLayout>
</template>

<style scoped lang="scss">
  .portfolio {
    &__body {
      display: flex;
      flex-direction: column;
      gap: 120px;
    }

    &__wrapper {
      top: -100%;
    }

    &__mainImg {
    }

    &__title {
    }

    &__row {
      display: flex;
      justify-content: space-between;
      gap: 20px;

      &.wrap {
        flex-wrap: wrap;
      }
    }

    &__column {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    &__description {
      font-size: 24px;
      line-height: 1.42;
      color: rgba(255, 255, 255, 0.5);
    }
    &__description2 {
      font-size: 22px;
      line-height: 1.42;
      color: rgba(255, 255, 255, 0.5);
    }

    &__miniBlock {
      margin-top: 60px;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    &__title2 {
      font-weight: 600;
      font-size: 26px;
      line-height: 1.385;
    }
  }
</style>
