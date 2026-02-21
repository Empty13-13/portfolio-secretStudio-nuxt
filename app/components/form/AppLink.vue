<script setup="">
import LinkArrow from '~/assets/svg/link-arrow.svg'

defineProps({
  isArrow:{
    type:Boolean,
    default:false,
    required:false,
  },
  href:{
    type:String,
    required:true,
  },
  position:{
    type:String,
    required:false,
    default:'right',
  },
  blank:{
    type:Boolean,
  },
})
</script>

<template>
  <a v-if="blank" :href="href" class="link" target="_blank">
    <span v-if="isArrow" class="link__arrow">
      <svg fill="none" height="15" viewBox="0 0 15 15" width="15" xmlns="http://www.w3.org/2000/svg"><path
          d="m15 0.882h-2.49l-0.00878 9.86-10.7-10.7-1.76 1.76 10.7 10.7-9.86-0.00888v2.51h14.1z" fill="#f5f3ef"
          stroke-width=".998" /></svg>
    </span>
    <span class="link__mainText">
      <slot />
    </span>
    <span :class="position" class="link__firstText">
      <slot />
    </span>
    <span :class="position" class="link__doubleText">
      <slot />
    </span>
  </a>
  <NuxtLink v-else :href="href" class="link">
    <span v-if="isArrow" class="link__arrow">
      <LinkArrow />
    </span>
    <span class="link__mainText">
      <slot />
    </span>
    <span class="link__firstText" :class="position">
      <slot />
    </span>
    <span class="link__doubleText" :class="position">
      <slot />
    </span>
  </NuxtLink>
</template>

<style scoped lang="scss">
@use "../../assets/scss/base" as *;

.link {
  position    : relative;
  font-weight : 600;
  font-size   : 24px;
  line-height : 29px;
  overflow    : hidden;
  display     : flex;
  white-space : nowrap;

  &__arrow {
    margin-right : 15px;
    width : 24px;
    height : 24px;
    flex: 0 0 24px;

    svg {
      width : 100%;
    }
  }

  &__mainText {
    opacity : 0;
    @extend %noselect;
  }

  &__firstText {
    position   : absolute;
    top        : 0;
    right      : 0;
    transition : top 0.2s ease-in-out;

    &.center {
      right     : 50%;
      transform : translateX(50%);
    }
  }

  &__doubleText {
    position   : absolute;
    top        : 100%;
    right      : 0;
    transition : top 0.2s ease-in-out;

    &.center {
      right     : 50%;
      transform : translateX(50%);
    }
  }

  @media (any-hover : hover) {
    &:hover {
      .link__firstText {
        top : -100%;
      }

      .link__doubleText {
        top : 0;
      }
    }
  }

  &._hover {
    .link__firstText {
      top : -100%;
    }

    .link__doubleText {
      top : 0;
    }
  }
}
</style>