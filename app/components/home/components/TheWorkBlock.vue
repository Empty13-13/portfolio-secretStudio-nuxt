<script setup="" lang="ts">
import {ref} from "vue";
import LineArrow from "@/components/icons/lineArrow.vue";
import type {ProjectType} from "~~/interfaces/project.interface";


const work = defineModel<ProjectType>({
  required:true,
})

const body = ref()
const button = ref()

function customCursorMove(event:MouseEvent) {
  button.value.style.left = event.clientX + 'px';
  button.value.style.top = event.clientY + 'px';
  button.value.style.display = 'flex'; // Показываем кнопку
}

function customCursorLeave() {
  button.value.style.display = 'none'; // Скрываем кнопку, когда курсор покидает область
}
</script>

<template>
  <NuxtLink
      ref="body"
      :href="`/portfolio/${work.projectLink}`"
      class="ourWork"
      @mousemove.passive="customCursorMove"
      @mouseleave.passive="customCursorLeave"
      @mouseenter="customCursorMove"
  >
    <div class="ourWork__wrapper">
      <div class="ourWork__container">
        <div class="ourWork__body">
          <div class="ourWork__leftRow left-ourWork">
            <div class="left-ourWork__type _mobile">{{ work.type }}</div>
            <div class="left-ourWork__line">
              <h3 class="left-ourWork__title">{{ work.title }}</h3>
              <time :datetime="work.datetime.toDateString()" class="left-ourWork__year">{{ work.datetime.getFullYear() }}</time>
            </div>
            <div class="left-ourWork__line">
              <ul class="left-ourWork__tags tags">
                <li
                    v-for="tag in work.tags"
                    :key="tag"
                >
                  <a class="tag">
                    {{ tag }}
                  </a>
                </li>
              </ul>
              <div class="left-ourWork__type">{{ work.type }}</div>
            </div>
          </div>
          <div
              :class="{'_cover':work.projectLink==='bunker-online'}"
              class="ourWork__rightRow"
          >
            <NuxtImg
                :src="work.imgSrc[0]+'.jpg'"
                class="_img"
                loading="lazy"
                width="400"
                height="227"
                fit="cover"
                format="webp"
                :placeholder="[50, 25, 75, 5]"
            />
          </div>
        </div>
      </div>
    </div>
    <button ref="button" class="cursor">
      Посмотреть проект
      <span>
        <LineArrow />
      </span>
    </button>
  </NuxtLink>
</template>

<style scoped lang="scss">
@use "../../../assets/scss/breakPoints" as *;

.cursor {
  position        : fixed;
  padding         : 8px 22px;
  font-size       : 13px;
  line-height     : 23px;
  letter-spacing  : 2px;
  color           : #231F20;

  background      : rgba(255, 255, 255, 0.7);
  box-shadow      : 0 0.48175px 1.25255px -1.25px rgba(0, 0, 0, 0.286), 0px 1.83083px 4.76015px -2.5px rgba(0, 0, 0, 0.255), 0px 8px 20.8px -3.75px rgba(0, 0, 0, 0.1);
  border-radius   : 11px;
  cursor          : none;
  white-space     : nowrap;
  display         : flex;
  justify-content : center;
  align-items     : center;

  span {
    margin-left     : 7px;
    display         : flex;
    justify-content : center;
    align-items     : center;
  }
}

.ourWork {
  cursor   : none;
  position : relative;

  &__body {
    padding : 80px 0;
    display : flex;
    gap     : 45px;

    @media (max-width : $pc) {
      padding : 70px 0;
    }
    @media (max-width : $tablet) {
      padding        : 54px 0;
      flex-direction : column-reverse;
    }
    @media (max-width : $mobile) {
      padding : 42px 0 50px 0;
    }
    @media (max-width : $mobileSmall) {
      padding : 30px 0 50px 0;
    }
  }

  &__leftRow {
    display        : flex;
    flex-direction : column;
    flex           : 1 1 auto;
  }

  &__rightRow {
    display         : flex;
    justify-content : center;
    align-items     : center;
    flex            : 0 0 400px;
    height          : 227px;
    position        : relative;

    img {
      position   : absolute;
      width      : 100%;
      //object-fit : contain;
      height     : 100%;
    }

    @media (max-width : $tablet) {
      display : none;
    }
  }
}

.left-ourWork {
  &__line {
    display         : flex;
    justify-content : space-between;
    gap             : 30px;
    margin-bottom   : 11px;
    position        : relative;

    &:last-child {
      margin-bottom : 0;
    }
  }

  &__title {
    font-weight : 600;
    font-size   : 32px;
    line-height : 45px;
    opacity     : 0.75;

    @media (max-width : $pc) {
      font-size   : 29px;
      line-height : 1.5;
    }
    @media (max-width : $tablet) {
      font-size : 25px;
    }
    @media (max-width : $mobile) {
      font-size : 21px;
    }
    @media (max-width : $mobileSmall) {
      font-size : 18px;
    }
  }

  &__year {
    font-weight : 400;
    font-size   : 32px;
    line-height : 45px;
    color       : rgba(255, 255, 255, 0.5);

    @media (max-width : $pc) {
      font-size   : 29px;
      line-height : 1.5;
    }
    @media (max-width : $tablet) {
      font-size : 25px;
    }
    @media (max-width : $mobile) {
      font-size : 21px;
    }
    @media (max-width : $mobileSmall) {
      font-size : 18px;
    }
  }

  &__type {
    white-space    : nowrap;
    font-family    : "Inter", sans-serif;
    font-weight    : 400;
    font-size      : 16px;
    line-height    : 27px;
    letter-spacing : -0.16px;

    color          : rgba(255, 255, 255, 0.5);

    @media (max-width : $mobile) {
      display : none;

      &._mobile {
        @media (min-width : $mobile) {
          display : none;
        }
      }
    }

    &._mobile {
      display   : block;
      font-size : 14px;
      @media (min-width : $mobile) {
        display : none;
      }
      @media (max-width : $mobileSmall) {
        font-size   : 10px;
        line-height : 15px;
      }
    }
  }
}
</style>

<style lang="scss">
.ourWork__rightRow {
  picture {

    img {
      position        : absolute;
      left            : 0;
      top             : 0;
      object-fit      : contain;
      width           : 100%;
      height          : 100%;
      object-position : top;
    }
  }

  &._cover {
    picture {
      img {
        object-fit : cover;
      }
    }
  }
}
</style>