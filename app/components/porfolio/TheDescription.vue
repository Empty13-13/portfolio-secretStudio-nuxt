<script setup="" lang="ts">
  import AppTags from "@/components/AppTags.vue";
  import type {TagType} from "~~/interfaces/tag.interface";
  import type {ProjectType} from "~~/interfaces/project.interface";

  // tags:{
  //   type:Array,
  // },
  // project:{
  //   type:Object,
  //     required:true,
  // },
  defineProps<{
    tags?: TagType[];
    project: ProjectType;
  }>();
</script>

<template>
  <div class="description marginTop">
    <div class="description__container">
      <div class="description__content">
        <div class="description__body">
          <div class="description__column">
            <h1 class="description__title">{{ project.title }}</h1>
            <p class="description__description" v-text="project.description" />
          </div>
          <div class="description__column">
            <div v-if="project.globalLink" class="description__block block-description">
              <h3 class="block-description__title">url</h3>
              <a :href="project.globalLink" class="block-description__text" target="_blank">
                {{ project.globalLink }}
              </a>
            </div>
            <div class="description__block block-description">
              <h3 class="block-description__title">Тип проекта</h3>
              <p class="block-description__text">
                {{ project.type }}
              </p>
            </div>
            <div class="description__block block-description">
              <h3 class="block-description__title">Год разработки</h3>
              <time :datetime="project.datetime.toDateString()" class="left-ourWork__text">
                {{ project.datetime.getFullYear() }}
              </time>
            </div>
            <div v-if="project.addInfo" class="description__block block-description">
              <h3 class="block-description__title">Что-то еще</h3>
              <p class="block-description__text">
                {{ project.addInfo }}
              </p>
            </div>
          </div>
        </div>
        <div class="description__tags">
          <AppTags :tags="project.tags" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use "../../assets/scss/breakPoints" as *;

  .description {
    width: 100vw;

    &__container {
      height: 100%;
    }

    &__content {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding-top: 170px;
      padding-bottom: 57px;

      min-height: 100vh;

      @media (max-width: $pc) {
        padding-top: 161px;
      }
      @media (max-width: $tablet) {
        padding-top: 152px;
      }
      @media (max-width: $mobile) {
        min-height: auto;
        padding-top: 143px;
      }
      @media (max-width: $mobileSmall) {
        padding-top: 135px;
      }
    }

    &__body {
      display: flex;
      gap: 140px;
      margin-bottom: 60px;

      @media (max-width: $tablet) {
        flex-direction: column;
        gap: 40px;
      }
    }

    &__column {
      flex: 1 1 auto;

      &:nth-child(2) {
        flex: 0 0 383px;
        margin-top: 17px;

        @media (max-width: $tablet) {
          flex: 1 1 auto;
        }
      }
    }

    &__title {
      font-weight: 600;
      font-size: 104px;
      line-height: 1;
      letter-spacing: -5.2px;
      margin-bottom: 20px;

      @media (max-width: $pc) {
        letter-spacing: -4px;
        font-size: 88px;
      }
      @media (max-width: $tablet) {
        letter-spacing: -2px;
        font-size: 72px;
      }
      @media (max-width: $mobile) {
        letter-spacing: -1px;
        font-size: 56px;
      }
      @media (max-width: $mobileSmall) {
        letter-spacing: 0;
        font-size: 40px;
      }
    }

    &__description {
      font-weight: 600;
      font-size: 24px;
      line-height: 1.4;
      letter-spacing: -0.96px;
      color: rgba(255, 255, 255, 0.5);
      text-wrap: balance;
      white-space: pre-wrap;

      @media (max-width: $pc) {
        font-size: 24px;
        line-height: 1.3;
      }
      @media (max-width: $tablet) {
        font-size: 22px;
        line-height: 1.2;
      }
      @media (max-width: $mobile) {
        font-size: 20px;
        line-height: 1.1;
      }
      @media (max-width: $mobileSmall) {
        font-size: 18px;
        line-height: 1;
      }
    }

    &__tags {
      gap: 10px 20px;
    }
  }

  .block-description {
    display: flex;
    flex-direction: column;
    margin-bottom: 23px;

    &:last-child {
      margin-bottom: 0;
    }

    &__title {
      font-family: "JetBrains Mono", Inter, sans-serif;
      font-weight: 400;
      font-size: 14px;
      line-height: 21px;
      color: rgba(255, 255, 255, 0.5);
      margin-bottom: 6px;
      display: flex;
      justify-content: center;
      align-items: center;
      text-wrap: nowrap;

      &::after {
        content: "";
        width: 100%;
        height: 1px;
        background: #ffffff1a;
        margin-left: 10px;
      }
    }

    &__text {
    }
  }
</style>
