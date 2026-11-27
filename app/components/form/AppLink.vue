<script setup="" lang="ts">
  import LinkArrow from "~/assets/svg/link-arrow.svg";

  defineProps({
    isArrow: {
      type: Boolean,
      default: false,
      required: false,
    },
    href: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      required: false,
      default: "right",
    },
    blank: {
      type: Boolean,
      default: false,
    },
  });

  const slots = useSlots();
</script>

<template>
  <a v-if="blank" :href="href" class="link" target="_blank">
    <span v-if="isArrow" class="link__arrow">
      <LinkArrow />
    </span>
    <span v-if="slots.default" class="link__mainText">
      <slot />
    </span>
    <span v-if="slots.default" :class="position" class="link__firstText">
      <slot />
    </span>
    <span v-if="slots.default" :class="position" class="link__doubleText">
      <slot />
    </span>
  </a>
  <NuxtLink v-else :href="href" class="link">
    <span v-if="isArrow" class="link__arrow">
      <LinkArrow />
    </span>
    <span v-if="slots.default" class="link__mainText">
      <slot />
    </span>
    <span v-if="slots.default" class="link__firstText" :class="position">
      <slot />
    </span>
    <span v-if="slots.default" class="link__doubleText" :class="position">
      <slot />
    </span>
  </NuxtLink>
</template>

<style scoped lang="scss">
  @use "../../assets/scss/base" as *;

  .link {
    position: relative;
    font-weight: 600;
    font-size: 24px;
    line-height: 29px;
    overflow: hidden;
    display: flex;
    white-space: nowrap;

    &__arrow {
      margin-right: 15px;
      width: 24px;
      height: 24px;
      flex: 0 0 24px;

      svg {
        width: 100%;
      }
    }

    &__mainText {
      opacity: 0;
      @extend %noselect;
    }

    &__firstText {
      position: absolute;
      top: 0;
      right: 0;
      transition: top 0.2s ease-in-out;

      &.center {
        right: 50%;
        transform: translateX(50%);
      }
    }

    &__doubleText {
      position: absolute;
      top: 100%;
      right: 0;
      transition: top 0.2s ease-in-out;

      &.center {
        right: 50%;
        transform: translateX(50%);
      }
    }

    @media (any-hover: hover) {
      &:hover {
        .link__firstText {
          top: -100%;
        }

        .link__doubleText {
          top: 0;
        }
      }
    }

    &._hover {
      .link__firstText {
        top: -100%;
      }

      .link__doubleText {
        top: 0;
      }
    }
  }
</style>
