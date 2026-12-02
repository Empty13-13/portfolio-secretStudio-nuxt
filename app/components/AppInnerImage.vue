<script lang="ts" setup="">
  withDefaults(
    defineProps<{
      imgSrc?: string;
      imgSrcWrapper?: string;
      fit?: string;
      width?: string;
      height?: string;
      isMobile?: boolean;
      img1?: string;
      img2?: string;
      img3?: string;
      preload?: boolean;
      loading?: "lazy" | "eager";
      mainDescription?: string;
      withoutBackground?: boolean;
    }>(),
    {
      fit: "cover",
      width: "auto",
      height: "auto",
      imgSrcWrapper: undefined,
      isMobile: false,
      img1: undefined,
      img2: undefined,
      img3: undefined,
      imgSrc: undefined,
      preload: false,
      loading: undefined,
      mainDescription: undefined,
      withoutBackground: false,
    }
  );
</script>

<template>
  <div class="innerImage" :class="{mobile: isMobile, withoutBackground}">
    <NuxtPicture
      v-if="imgSrcWrapper"
      class="wrapperImg"
      :src="imgSrcWrapper"
      fit="cover"
      width="100%"
      height="100%"
      :modifiers="{blur: 4, quality: 20}"
    />
    <NuxtPicture
      v-if="!isMobile"
      class="mainImg"
      :src="imgSrc"
      :loading="loading"
      :fit="fit"
      :placeholder="20"
      :width="width"
      :height="height"
      :preload="preload"
    />
    <p class="innerImage__description numeric">{{ mainDescription }}</p>
    <div v-if="isMobile && img1 && img2 && img3" class="innerImage__mobile">
      <NuxtPicture
        class="mobileImg"
        :src="img1"
        :loading="loading"
        :fit="fit"
        :placeholder="20"
        :width="width"
        :height="height"
      />
      <NuxtPicture
        class="mobileImg"
        :src="img2"
        :loading="loading"
        :fit="fit"
        :placeholder="20"
        :width="width"
        :height="height"
      />
      <NuxtPicture
        class="mobileImg"
        :src="img3"
        :loading="loading"
        :fit="fit"
        :placeholder="20"
        :width="width"
        :height="height"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
  @use "@scss/breakPoints" as *;

  .innerImage {
    background-color: #1c1c1c;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 65px;
    position: relative;
    overflow: hidden;
    flex-direction: column;

    &.mobile {
      flex-direction: row;
    }

    &.withoutBackground {
      padding: 0;
      background-color: transparent;
      overflow: visible;
    }

    @media (max-width: $pc) {
      padding: 55px;
    }
    @media (max-width: $tablet) {
      padding: 40px;
    }
    @media (max-width: $mobile) {
      padding: 30px;
    }
    @media (max-width: $mobileSmall) {
      padding: 20px;
    }

    &__mobile {
      position: relative;
      z-index: 2;
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      justify-content: space-evenly;
      width: 100%;
    }

    .mainImg {
      display: block;
      width: 100%;
      height: auto;
      border: 1px solid rgba(255, 255, 255, 0.1);
      filter: drop-shadow(4px 4px 20px #000000);
      border-radius: 15px;
      overflow: hidden;
      object-position: center;
      transition: scale 0.4s;
      scale: 1;

      @media (any-hover: hover) {
        &:hover {
          scale: 1.075;
        }
      }

      @media (max-width: $tablet) {
        filter: drop-shadow(4px 4px 18px #000000);
      }
      @media (max-width: $mobile) {
        filter: drop-shadow(4px 4px 12px #000000);
      }
      @media (max-width: $mobileSmall) {
        filter: drop-shadow(4px 4px 8px #000000);
      }
    }

    &__description {
      margin-top: 24px;
      display: inline;
      width: 100%;
    }
  }

  .mainImg :deep(img) {
    display: block;
    width: 100%;
    height: auto !important;
    //aspect-ratio: 1339 / 733;
  }

  .wrapperImg {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;

    & :deep(img) {
      object-fit: cover;
      width: 100%;
      height: 100%;
    }
  }

  .mobileImg {
    transition: scale 0.4s;
    scale: 1;

    @media (any-hover: hover) {
      &:hover {
        scale: 1.1;
      }
    }

    & :deep(img) {
      border-radius: 20px;
      overflow: hidden;
    }
  }
</style>
