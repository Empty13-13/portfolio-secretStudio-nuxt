<script lang="ts" setup="">
  import TheDescription from "~/components/porfolio/TheDescription.vue";
  import TheInfoBlock from "~/components/porfolio/TheInfoBlock.vue";
  import AppInnerImage from "~/components/AppInnerImage.vue";
  import TheOtherProjects from "~/components/porfolio/TheOtherProjects.vue";
  import type {ProjectType} from "~~/interfaces/project.interface.ts";
  import TheGame from "~/components/home/xgame/TheGame.vue";

  const projectStore = useProjectStore();

  definePageMeta({
    layout: false,
  });

  const project = projectStore.list[1] as ProjectType;

  useHead({
    title: project.title,
    meta: [{name: "description", content: "Разработка веб-приложений всех категорий"}],
    htmlAttrs: {
      lang: "ru",
    },
    link: [{rel: "icon", type: "image/x-icon", href: "/favicon.ico"}],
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
      <TheInfoBlock style-type="title">
        <template #title>BOTNETIC / TELEGRAM COMMERCE</template>
        <template #default>
          <div class="portfolio__title title">
            Магазин в Telegram.<br />
            Управление — в одном окне.
          </div>
          <p class="portfolio__description title">
            От первого подключения к боту до ежедневной работы с заказами.<br />
            Личный кабинет, в котором владелец видит магазин как единую систему.
          </p>

          <AppInnerImage
            img-src="/img/portfolio/botnetic/in/1.png"
            main-description="Обзор магазинов: статусы, контакты и быстрый переход к управлению."
            width="1287"
            height="710"
            :preload="true"
            loading="eager"
          />
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>01 / КОНТЕКСТ</template>
        <template #default>
          <h3 class="portfolio__title">
            Не просто запустить магазин.<br />
            Сделать им удобно управлять.
          </h3>
          <div class="portfolio__row">
            <div class="portfolio__column gap20">
              <h4 class="numeric fz14">ЗАДАЧА</h4>
              <p class="portfolio__description fz26">
                Объединить запуск магазина через Telegram-бота и повседневную работу: товары, заказы, настройки и
                доступы сотрудников.
              </p>
            </div>
            <div class="portfolio__column gap20">
              <h4 class="numeric fz14">РЕШЕНИЕ</h4>
              <p class="portfolio__description fz26">
                Единый кабинет с общей навигацией, пошаговым созданием магазина и отдельными рабочими пространствами для
                ключевых задач.
              </p>
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>02 / ЗАПУСК МАГАЗИНА</template>
        <template #default>
          <h3 class="portfolio__title">Четыре шага до готового магазина</h3>
          <p class="portfolio__description fz26">
            Большую форму разделили на понятные этапы: адрес, способы получения и оплаты, график работы и контакты.
            Прогресс всегда перед глазами.
          </p>
          <div class="portfolio__row" style="gap: 22px">
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">01 / Адрес</h4>
              <AppInnerImage :without-background="true" img-src="/img/portfolio/botnetic/in/2.1.png" width="348" />
            </div>
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">02 / Настройки</h4>
              <AppInnerImage :without-background="true" img-src="/img/portfolio/botnetic/in/2.2.png" width="348" />
            </div>
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">03 / График</h4>
              <AppInnerImage :without-background="true" img-src="/img/portfolio/botnetic/in/2.3.png" width="348" />
            </div>
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">04 / Контакты</h4>
              <AppInnerImage :without-background="true" img-src="/img/portfolio/botnetic/in/2.4.png" width="348" />
            </div>
          </div>
          <div class="portfolio__row">
            <p class="portfolio__title fz30">Четыре шага до готового магазина</p>
            <p class="portfolio__description">
              Созданный магазин становится частью общего кабинета, где можно управлять его данными и заказами.
            </p>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>03 / ВСЁ О МАГАЗИНЕ</template>
        <template #default>
          <h3 class="portfolio__title">Одна карточка вместо десятка вкладок</h3>
          <p class="portfolio__description fz26">
            Контакты, расписание, доставка и оплата — на одном экране. Ниже — последние заказы, чтобы сразу перейти к
            текущим задачам.
          </p>
          <AppInnerImage
            :without-background="true"
            img-src="/img/portfolio/botnetic/in/3.0.png"
            width="1420"
            height="805"
          />
          <div class="portfolio__row" style="gap: 22px">
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">Адрес магазина</h4>
              <AppInnerImage
                :without-background="true"
                img-src="/img/portfolio/botnetic/in/3.1.png"
                width="348"
                height="512"
                loading="lazy"
              />
            </div>
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">Доставка и оплата</h4>
              <AppInnerImage
                :without-background="true"
                img-src="/img/portfolio/botnetic/in/3.2.png"
                width="348"
                height="512"
                loading="lazy"
              />
            </div>
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">График работы</h4>
              <AppInnerImage
                :without-background="true"
                img-src="/img/portfolio/botnetic/in/3.3.png"
                width="348"
                height="512"
                loading="lazy"
              />
            </div>
            <div class="portfolio__column gap20" style="max-width: 340px">
              <h4 class="numeric fz14">Контакты</h4>
              <AppInnerImage
                :without-background="true"
                img-src="/img/portfolio/botnetic/in/3.4.png"
                width="348"
                height="512"
                loading="lazy"
              />
            </div>
          </div>
          <div class="portfolio__row rowLeft">
            <p class="portfolio__description">
              Настройки сгруппированы в раскрывающиеся блоки: можно изменить нужное, не проходя весь сценарий создания
              заново.
            </p>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>04 / ОПЕРАЦИОННАЯ РАБОТА</template>
        <template #default>
          <h3 class="portfolio__title">Заказ — со всеми деталями</h3>
          <p class="portfolio__description fz26">
            Состав и стоимость слева, данные клиента и доставки справа.<br />
            Статус и основные действия вынесены в верхнюю часть экрана.
          </p>
          <AppInnerImage
            :without-background="true"
            img-src="/img/portfolio/botnetic/in/4.png"
            width="1420"
            height="760"
          />
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>05 / КОМАНДА</template>
        <template #default>
          <h3 class="portfolio__title">У каждого — своя роль в магазине</h3>
          <p class="portfolio__description fz26">
            Список сотрудников объединяет роли, имена и Telegram-аккаунты.<br />
            Отсюда можно добавить участника команды или изменить его данные.
          </p>
          <AppInnerImage
            :without-background="true"
            img-src="/img/portfolio/botnetic/in/5.png"
            width="1420"
            height="760"
          />
          <div class="portfolio__row rowRight">
            <div class="portfolio__column">
              <h4 class="portfolio__title">
                Команда растёт.<br />
                Порядок остаётся.
              </h4>
              <p class="portfolio__description fz26">
                Имя, контактные данные и роль собраны в одной форме.<br />
                <br />
                Привязка Telegram-аккаунта доступна прямо из списка сотрудников.
              </p>
            </div>
            <div class="portfolio__row">
              <AppInnerImage
                :without-background="true"
                img-src="/img/portfolio/botnetic/in/5.1.png"
                width="440"
                height="648"
              />
              <AppInnerImage
                :without-background="true"
                img-src="/img/portfolio/botnetic/in/5.2.png"
                width="440"
                height="648"
              />
            </div>
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>06 / ПРАВА ДОСТУПА</template>
        <template #default>
          <h3 class="portfolio__title">Не всем нужно видеть всё</h3>
          <p class="portfolio__description fz26">
            Роли определяют, с какими разделами и действиями работает сотрудник.<br />
            Детальная матрица позволяет настроить доступ под задачи команды.
          </p>
          <div class="portfolio__row" style="grid-template-columns: 1fr 0.4fr">
            <AppInnerImage
              :without-background="true"
              img-src="/img/portfolio/botnetic/in/6.1.png"
              width="1028"
              height="567"
              style="max-height: 567px"
              main-description="Роли команды"
            />
            <AppInnerImage
              :without-background="true"
              img-src="/img/portfolio/botnetic/in/6.2.png"
              width="387"
              height="567"
              fit="contain"
              style="max-height: 567px"
              main-description="Права на уровне действий"
            />
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>07 / ВИЗУАЛЬНАЯ СИСТЕМА</template>
        <template #default>
          <h3 class="portfolio__title">Один продукт. Две темы.</h3>
          <p class="portfolio__description fz26">
            Светлая и тёмная версии сохраняют общую структуру и синий акцент.<br />
            Знакомые элементы помогают ориентироваться уже на экране входа.
          </p>
          <div class="portfolio__row">
            <AppInnerImage
              :without-background="true"
              img-src="/img/portfolio/botnetic/in/7.1.png"
              width="717"
              height="395"
              main-description="Светлая тема"
            />
            <AppInnerImage
              :without-background="true"
              img-src="/img/portfolio/botnetic/in/7.2.png"
              width="717"
              height="395"
              main-description="Тёмная тема"
            />
          </div>
        </template>
      </TheInfoBlock>
      <TheInfoBlock>
        <template #title>08 / ТАРИФЫ</template>
        <template #default>
          <h3 class="portfolio__title">План под масштаб магазина</h3>
          <p class="portfolio__description fz26">
            Стоимость, ограничения и период оплаты собраны на одном экране.<br />
            Карточки позволяют сравнить условия и выбрать подходящий вариант.
          </p>
          <AppInnerImage
            :without-background="true"
            img-src="/img/portfolio/botnetic/in/8.png"
            width="717"
            height="395"
            main-description="Сравнение планов / Переключение периода / Выбор тарифа"
          />
        </template>
      </TheInfoBlock>

      <TheInfoBlock>
        <template #title>09 / ИТОГ</template>
        <template #default>
          <h3 class="portfolio__title">
            От Telegram-бота —<br />
            к системе управления магазином.
          </h3>
          <p class="portfolio__description fz26" style="max-width: 1000px; text-wrap: balance; margin-bottom: 40px">
            Botnetic объединяет запуск и ежедневные задачи магазина в одном кабинете. Общая навигация связывает
            магазины, товары, заказы и команду, а отдельные сценарии помогают работать с деталями без потери контекста.
          </p>
          <div class="portfolio__row">
            <div class="portfolio__column gap20">
              <div class="numeric fz16">01 / ЗАПУСК</div>
              <p class="portfolio__description" style="color: white">
                Создать магазин, заполнить данные и подготовить его к работе в Telegram.
              </p>
            </div>
            <div class="portfolio__column gap20">
              <div class="numeric fz16">02 / УПРАВЛЕНИЕ</div>
              <p class="portfolio__description" style="color: white">
                Работать с товарами и заказами, менять настройки и держать данные магазина под рукой.
              </p>
            </div>
            <div class="portfolio__column gap20">
              <div class="numeric fz16">03 / КОМАНДА</div>
              <p class="portfolio__description" style="color: white">
                Добавлять сотрудников, распределять роли и настраивать права на нужные действия.
              </p>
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
