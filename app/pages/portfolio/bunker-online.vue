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
    </div>
  </NuxtLayout>
</template>

<style scoped lang="scss">
  @use "@scss/cores/portflio" as *;
</style>
