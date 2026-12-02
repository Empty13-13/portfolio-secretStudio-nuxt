<script lang="ts" setup="">
  import TheDescription from "~/components/porfolio/TheDescription.vue";
  import TheInfoBlock from "~/components/porfolio/TheInfoBlock.vue";
  import AppInnerImage from "~/components/AppInnerImage.vue";
  import TheOtherProjects from "~/components/porfolio/TheOtherProjects.vue";
  import type {ProjectType} from "~~/interfaces/project.interface.ts";
  import TheColorBlock from "~/components/home/xgame/TheColorBlock.vue";
  import TheGame from "~/components/home/xgame/TheGame.vue";

  const projectStore = useProjectStore();

  definePageMeta({
    layout: false,
  });

  const project = projectStore.list[4] as ProjectType;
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
      <TheInfoBlock style-type="title">
        <template #title>X-GAME / TELEGRAM MINI APP</template>
        <template #default>
          <div class="portfolio__title title">Аркада внутри Telegram</div>

          <p class="portfolio__description title">
            Знакомая механика лабиринта, пиксельные персонажи и награда за прохождение.<br />
            Игровой опыт X-GAME в формате короткого мобильного челленджа.
          </p>

          <TheColorBlock />
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>02 / ЗАДАЧА</template>
        <template #default>
          <div class="portfolio__row">
            <div class="portfolio__title">Превратить знакомство с брендом в игру</div>
            <div class="portfolio__column">
              <p class="portfolio__description fz28">
                Создать Telegram Mini App с узнаваемой аркадной механикой: пользователь проходит лабиринт, собирает
                предметы и получает понятный стимул дойти до финала.
              </p>
              <div class="portfolio__miniBlock">
                <h3 class="numeric fz16 ylw">Ключевой фокус</h3>
                <p class="portfolio__description2" style="color: white">Быстрый старт · Простые правила · Награда</p>
              </div>
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>03 / РЕШЕНИЕ</template>
        <template #default>
          <div class="portfolio__column">
            <div class="portfolio__title">Один короткий игровой цикл</div>
            <div class="portfolio__row wrap">
              <TheInfoBlock style="flex: 1 0 30%" title-class="ylw">
                <template #title>01</template>
                <template #default>
                  <div class="portfolio__title2">Понятный вход</div>
                  <p class="portfolio__description fz22">
                    Стартовое окно объясняет цель и предлагает сразу перейти к игре.
                  </p>
                </template>
              </TheInfoBlock>
              <TheInfoBlock style="flex: 1 0 30%" title-class="ylw">
                <template #title>02</template>
                <template #default>
                  <div class="portfolio__title2">Знакомая механика</div>
                  <p class="portfolio__description fz22">
                    Лабиринт в духе Pac-Man, сбор предметов и узнаваемые пиксельные персонажи.
                  </p>
                </template>
              </TheInfoBlock>
              <TheInfoBlock style="flex: 1 0 30%" title-class="ylw">
                <template #title>03</template>
                <template #default>
                  <div class="portfolio__title2" style="font-size: 26px">Мотивация в финале</div>
                  <p class="portfolio__description fz22">
                    Победа открывает промокод, а неудача — возможность попробовать снова.
                  </p>
                </template>
              </TheInfoBlock>
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>04 / ВИЗУАЛЬНЫЙ ЯЗЫК</template>
        <template #default>
          <h3 class="portfolio__title">Пиксели с характером</h3>
          <div class="portfolio__row rowRight">
            <div class="portfolio__column center" style="background-color: #eaece8; padding: 25px">
              <NuxtPicture src="/img/portfolio/xgame/in/pixels.png" />
            </div>
            <div class="portfolio__column">
              <h4 class="portfolio__title fz42">Ретро-эстетика, собранная из деталей</h4>
              <p class="portfolio__description fz26">
                Кадры движения и эмоций задают характер персонажей. Тайлы формируют лабиринт, а предметы становятся
                визуальной целью челленджа.
              </p>
              <h4 class="numeric fz16" style="font-size: 16px">Палитра игрового мира</h4>
              <div
                class="portfolio__row"
                style="gap: 23px; grid-template-columns: repeat(auto-fit, minmax(213px, 1fr))"
              >
                <div class="portfolio__column" style="gap: 20px">
                  <div class="portfolio__colorBlock" style="background-color: #010000"></div>
                  <span class="numeric fz16" style="display: inline-block">ПОЛЕ</span>
                </div>
                <div class="portfolio__column" style="gap: 20px">
                  <div class="portfolio__colorBlock" style="background-color: #2d515d"></div>
                  <span class="numeric fz16">ЛАБИРИНТ</span>
                </div>
                <div class="portfolio__column" style="gap: 20px">
                  <div class="portfolio__colorBlock" style="background-color: #e1ff00"></div>
                  <span class="numeric fz16">АКЦЕНТ</span>
                </div>
              </div>
              <p class="portfolio__description" style="text-wrap: balance">
                Чёрный фон держит фокус на игре.<br />
                Холодные стены и яркие акценты разделяют пространство, цель и награду.
              </p>
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>05 / ИГРОВОЙ СЦЕНАРИЙ</template>
        <template #default>
          <h3 class="portfolio__title">От первого старта до награды</h3>
          <div class="portfolio__row">
            <div class="portfolio__column">
              <AppInnerImage img-src="/img/portfolio/xgame/in/1.png" width="333px" height="345px" />
              <h4 class="portfolio__title fz26" style="margin-bottom: -20px; margin-top: auto">01 / Старт</h4>
              <p class="portfolio__description fz22">Короткие правила и одна точка входа в игру.</p>
            </div>
            <div class="portfolio__column">
              <AppInnerImage img-src="/img/portfolio/xgame/in/2.png" width="333px" height="382px" />
              <h4 class="portfolio__title fz26" style="margin-bottom: -20px; margin-top: auto">02 / Победа</h4>
              <p class="portfolio__description fz22">Промокод и переход на сайт X-GAME.</p>
            </div>
            <div class="portfolio__column">
              <AppInnerImage img-src="/img/portfolio/xgame/in/3.png" width="333px" height="267px" />
              <h4 class="portfolio__title fz26" style="margin-bottom: -20px; margin-top: auto">03 / Ещё попытка</h4>
              <p class="portfolio__description fz22">Прогресс и быстрый возврат к челленджу.</p>
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock id="game">
        <template #title>06 / ИГРА В КЕЙСЕ</template>
        <template #default>
          <h3 class="portfolio__title">Теперь — ваша очередь</h3>
          <p class="portfolio__descrtiption">
            Место для интерактивной версии: рабочую игру добавим на следующем этапе.
          </p>
          <TheGame />
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>07 / ИТОГ</template>
        <template #default>
          <div class="portfolio__row">
            <div class="portfolio__title">Бренд, с которым можно поиграть</div>
            <div class="portfolio__column">
              <p class="portfolio__description fz28">
                Игровая концепция X-GAME объединяет ретро-эстетику, простой сценарий и награду в финале. Вместо обычного
                промосообщения — короткий челлендж внутри Telegram.
              </p>
              <div class="portfolio__miniBlock">
                <h3 class="numeric fz16 ylw">В кейсе</h3>
                <p class="portfolio__description2" style="color: white">
                  Игровой экран · Пиксельные спрайты Старт · Победа · Повторная попытка
                </p>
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
</style>
