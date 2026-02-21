<script setup="">
import {onBeforeUnmount, onMounted} from "vue";
import {useScrollStore} from "~/stores/scroll.store.ts";
import TheWorkBlock from "@/components/home/components/TheWorkBlock.vue";
import {useProjectStore} from "~/stores/project.store.ts";


const scrollStore = useScrollStore()
const projectStore = useProjectStore()
let blocks

onMounted(() => {
  blocks = document.querySelectorAll(".content-ourWorks__item");
  window.addEventListener('scroll', stickyElements, {passive:true});
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', stickyElements, {passive:true});
})


function stickyElements() {
  for (const block of blocks) {
    if (block.offsetTop - 90 <= scrollStore.actualScrollY) {
      block.classList.add("sticky");
    }
    else {
      block.classList.remove("sticky");
    }
  }
}
</script>

<template>
  <section class="ourWorks" id="portfolio">
    <div class="ourWorks__container">
      <div class="ourWorks__body">
        <h2 class="ourWorks__title titleH2">Портфолио</h2>
        <div class="ourWorks__description description-ourWorks descriptionH2">
          <p class="description-ourWorks__text">Наши работы</p>
        </div>
      </div>
    </div>
    <div class="ourWorks__content content-ourWorks">
      <ul class="content-ourWorks__list">
        <li class="content-ourWorks__item"
            v-for="(work,index) of projectStore.list"
            :key="work.id"
            :style="`z-index:${1+index};`"
        >
          <TheWorkBlock v-model="projectStore.list[index]"/>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.sticky {
  position: sticky;
  top: 90px;
  width: 100%;
}

.ourWorks {
  z-index: 2;
  position: relative;
  padding-bottom: 140px;

  &__container {
  }

  &__body {
  }

  &__title {
  }
}

.description-ourWorks {
  margin-bottom: 80px;

  &__text {
  }
}

.content-ourWorks {
  &__list {
    display: grid;
    grid-template-rows: repeat(auto-fill, 1fr);
  }

  &__item {
    &:nth-child(1n) {
      background-color: #171717;
    }

    &:nth-child(2n) {
      background-color: #363636;
    }

    &:nth-child(3n) {
      background-color: #1F1F1F;
    }
  }
}

</style>