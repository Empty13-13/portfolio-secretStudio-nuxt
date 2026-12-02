<script setup="" lang="ts">
  import AppTags from "@/components/AppTags.vue";
  import {useProjectStore} from "~/stores/project.store";
  import {onMounted, onUnmounted} from "vue";

  const router = useRouter();

  const projects = useProjectStore();

  const props = defineProps({
    actualIndex: {
      type: Number,
      required: true,
    },
  });

  onMounted(() => {
    projects.setRandomProjects(props.actualIndex);
  });

  onUnmounted(() => {
    projects.randomList = [];
  });
</script>

<template>
  <div v-if="projects.randomList.length" class="projects">
    <div class="projects__container">
      <div class="projects__body">
        <h2 class="projects__title">Другие проекты</h2>
        <div class="projects__content">
          <ul class="projects__list">
            <li v-for="project in projects.randomList" :key="project.id" class="projects__item">
              <div class="projects__block block-projects" @click="router.push(project.projectLink)">
                <div class="block-projects__body">
                  <div class="block-projects__tags">
                    <AppTags :tags="project.tags" />
                  </div>
                  <div class="block-projects__line">
                    <h3 class="block-projects__title">{{ project.title }}</h3>
                    <time :datetime="project.datetime.toDateString()" class="block-projects__year">
                      {{ project.datetime.getFullYear() }}
                    </time>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @use "../../assets/scss/breakPoints" as *;

  .projects {
    margin-bottom: 80px;

    &__container {
    }

    &__body {
    }

    &__title {
      font-weight: 600;
      font-size: 48px;
      line-height: 1;
      letter-spacing: -1.92px;
      margin-bottom: 48px;
      display: flex;
      justify-content: center;
      align-items: center;

      &::after {
        content: "";
        flex: 1 1 auto;
        margin-left: 44px;
        height: 1px;
        background: #ffffff1a;
        margin-top: 5px;
      }

      @media (max-width: $pc) {
        font-size: 42px;
      }
      @media (max-width: $tablet) {
        font-size: 36px;
      }
      @media (max-width: $mobile) {
        font-size: 30px;

        &::after {
          margin-left: 20px;
        }
      }
      @media (max-width: $mobileSmall) {
        font-size: 24px;
      }
    }

    &__content {
    }

    &__list {
      display: flex;
      flex-wrap: wrap;
      justify-content: inherit;
      align-items: inherit;
    }

    &__item {
      flex: 0 1 50%;
      cursor: pointer;
      transition: background 0.15s ease-in-out;
      background: #2e2e2e;

      &:nth-child(1) {
        background: #171717;
        @media (any-hover: hover) {
          &:hover {
            background: #1e1e1e;
          }
        }
      }

      &:nth-child(2) {
        background: #1f1f1f;
        @media (any-hover: hover) {
          &:hover {
            background: #292828;
          }
        }
      }

      &:nth-child(3) {
        background: #262626;
        @media (any-hover: hover) {
          &:hover {
            background: #2c2c2c;
          }
        }
      }

      &:nth-child(4) {
        background: #2e2e2e;
        @media (any-hover: hover) {
          &:hover {
            background: #333333;
          }
        }
      }

      @media (max-width: $tablet) {
        flex: 1 1 auto;
      }
    }
  }

  .block-projects {
    padding: 50px 96px;
    height: 100%;

    @media (max-width: $pc) {
      padding: 45px 86px;
    }
    @media (max-width: $tablet) {
      padding: 40px 65px;
    }
    @media (max-width: $mobile) {
      padding: 35px 45px;
    }
    @media (max-width: $mobileSmall) {
      padding: 30px 35px;
    }

    &__body {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    &__tags {
      margin-bottom: 70px;

      @media (max-width: $pc) {
        margin-bottom: 60px;
      }
      @media (max-width: $tablet) {
        margin-bottom: 50px;
      }
      @media (max-width: $mobile) {
        margin-bottom: 40px;
      }
      @media (max-width: $mobileSmall) {
        margin-bottom: 30px;
      }
    }

    &__line {
      display: flex;
      gap: 30px;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
    }

    &__title {
      font-weight: 600;
      font-size: 32px;
      line-height: 45px;
      letter-spacing: -1.28px;

      color: #ffffff;
      opacity: 0.75;
    }

    &__year {
      font-weight: 400;
      font-size: 32px;
      line-height: 45px;
      letter-spacing: -1.28px;
      color: #ffffff80;
    }
  }
</style>
