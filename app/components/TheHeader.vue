<script setup="" lang="ts">
import {useScrollStore} from "~/stores/scroll.store";
import AppLink from "@/components/form/AppLink.vue";
import {reactive} from "vue";
import {useHeaderStore} from "~/stores/header.store";
import LineArrow from "@/components/icons/lineArrow.vue";


const scrollStore = useScrollStore()
const headerStore = useHeaderStore()

const links = reactive([
  {id: 0, text: 'Наши услуги', href: '#service', onlyHome: true},
  {id: 1, text: 'Портфолио', href: '#portfolio', onlyHome: true},
  {id: 2, text: 'Контакты', href: '#contacts'},
])
</script>

<template>
  <header class="header">
    <div class="header__container">
      <div class="header__body">
        <NuxtLink v-if="headerStore.isHomeHeader()" :to="{name:'index',hash:'#welcome'}" class="header__logo _pc">
          Secret
          Studio
        </NuxtLink>
        <router-link v-if="headerStore.isHomeHeader()" :to="{name:'index',hash:'#welcome'}" class="header__logo _tablet">
          SS
        </router-link>
        <router-link v-else class="header__logo _noHome" :to="{name:'index', hash:'#portfolio'}">
          <LineArrow
              color="#FFFFFF80"
              :direction="2"
              :height="15"
              :scale="2"
              :width="18"
          />
          Назад
        </router-link>
        <div class="header__progressBar progressBar">
          <div class="progressBar__body">
            <ClientOnly>
              <span :style="`width:${scrollStore.getPercentScrollHeight()}%;`" />
            </ClientOnly>
          </div>
        </div>
        <div
            class="header__menu menu"
            :class="{'_noHome':!headerStore.isHomeHeader()}"
        >
          <button
              type="button"
              class="menu__icon icon-menu"
              :class="{'_open':headerStore.isMobileShowBody}"
              @click="headerStore.isMobileShowBody = !headerStore.isMobileShowBody"
          >
            <span />
          </button>
          <nav
              class="menu__body"
              :class="{'_open':headerStore.isMobileShowBody}"
          >
            <ul
                class="menu__list"
                :class="{'_open':headerStore.isMobileShowBody}"
            >
              <li
                  v-for="link in links"
                  :key="link.id"
                  class="menu__item"
                  :class="{'_visible':headerStore.isHomeHeader()?true:!link.onlyHome}"
              >
                <AppLink
                    :href="link.href"
                    class="menu__link">
                  {{ link.text }}
                </AppLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use "../assets/scss/colors" as *;
@use "../assets/scss/breakPoints" as *;
@use "@/assets/scss/base/funcMixins" as *;

.header {
  position   : fixed;
  width      : 100%;
  left       : 0;
  top        : 0;
  padding    : 35px 0;
  z-index    : 100;
  background : $backgroundColor;

  &__container {
  }

  &__body {
    display         : flex;
    justify-content : space-between;
    align-items     : center;
    gap             : 50px;
    @media (max-width : $mobile) {
      gap : 20px;
    }
  }

  &__logo {
    line-height : 1.2;
    transition  : color 0.1s ease-in-out;

    @media (any-hover : hover) {
      &:hover {
        color : $mainColorHover;
      }
    }

    &._tablet {
      z-index : 5;
      @media (min-width : $tablet) {
        display : none;
      }
    }

    &._pc {
      @media (max-width : $tablet) {
        display : none;
      }
    }

    &._noHome {
      z-index         : 5;
      display         : flex;
      justify-content : center;
      align-items     : center;

      svg {
        margin-right : 7px;
      }

      @media (any-hover : hover) {
        &:hover {
          svg > path {
            stroke : black;
          }
        }
      }
    }
  }
}

.progressBar {
  display     : flex;
  align-items : center;
  flex        : 1 1 auto;
  z-index     : 5;

  @media (max-width : $tablet) {
    flex : 0 1 75%;
  }

  &__body {
    background : #272727;
    height     : 1px;
    width      : 100%;

    span {
      background : $mainColor;
      height     : 1px;
      display    : block;
      transition : width 0.05s;
    }
  }
}

.menu {
  flex : 0 1 25%;

  &._noHome {
    flex : 0 1 auto;
  }

  @media (max-width : $tablet) {
    flex : 0 0 30px;
  }

  &__icon {
  }

  &__body {
    @media (max-width : $tablet) {
      position        : fixed;
      left            : 0;
      top             : 0;
      width           : 100%;
      height          : 100%;
      background      : $backgroundColor;
      display         : flex;
      justify-content : center;
      align-items     : center;
      visibility      : hidden;

      &._open {
        visibility : visible;
      }
    }
  }

  &__list {
    display         : flex;
    justify-content : space-between;
    gap             : 10px;

    @media (max-width : $tablet) {
      &._open {
        flex-direction  : column;
        justify-content : center;
        align-items     : center;
      }
    }
  }

  &__item {
    display : none;

    &._visible {
      display : block;
    }
  }

  &__link {
    font-weight : 400;
    font-size   : 16px;
    line-height : 27px;
  }
}

.icon-menu {
  display : none;
  @media (max-width : $tablet) {
    display  : block;
    position : relative;
    width    : rem(30);
    height   : rem(18);
    cursor   : pointer;
    z-index  : 5;
    span,
    &::before,
    &::after {
      content          : "";
      transition       : all 0.1s ease-in-out;
      right            : 0;
      position         : absolute;
      width            : 100%;
      height           : rem(2);
      background-color : $mainColor;
      border-radius    : 30%;
    }
    &::before {
      top : 0;
    }
    &::after {
      bottom : 0;
    }
    span {
      top : calc(50% - rem(1));
    }
    &._open {
      span {
        width : 0;
      }

      &::before,
      &::after {
      }

      &::before {
        top       : calc(50% - rem(1));
        transform : rotate(-45deg);
      }

      &::after {
        bottom    : calc(50% - rem(1));
        transform : rotate(45deg);
      }
    }
  }
}
</style>