<script setup="">
import {useProjectStore} from "@/stores/project.store.ts";
import TheDescription from "@/components/porfolio/TheDescription.vue";
import TheOtherProjects from "@/components/porfolio/TheOtherProjects.vue";
import {computed, nextTick, onBeforeMount, onMounted, onUpdated, ref} from "vue";
import router from "@/router/index.js";
import AppContacts from "@/components/AppContacts.vue";


const projectStore = useProjectStore()

const index = ref(-1)
const getProject = computed(() => projectStore.list[index.value] || {})

onBeforeMount(() => {
  index.value = projectStore.list.findIndex(item => item.projectLink === router.currentRoute.value.params.name)
  if (!(index.value >= 0)) {
    router.push({name:'home', hash:'#portfolio'})
  }
})

onMounted(() => {
  window.scroll(0, 0)
})

onUpdated(async () => {
  index.value = projectStore.list.findIndex(item => item.projectLink === router.currentRoute.value.params.name)
  if (!(index.value >= 0)) {
    await router.push({name:'home', hash:'#portfolio'})
  }
  await nextTick(() => {
    projectStore.setRandomProjects(index.value + 1)
  })
})

</script>

<template>
  <TheDescription
      :project="getProject"
  />
  <div class="images">
    <div class="images__container">
      <div class="images__content">
        <ul class="images__list">
          <li v-for="imgLink in getProject.imgSrc"
              :key="imgLink"
          >
            <AppImage
                :img-src-name="imgLink"
            />
          </li>
        </ul>

      </div>
    </div>
  </div>
  <TheOtherProjects
      :actual-index="getProject.id"
  />
  <AppContacts/>
</template>

<style scoped lang="scss">
@use '../../assets/scss/breakPoints' as *;

.images {
  margin-bottom: 144px;

  @media (max-width: $pc) {
    margin-bottom: 120px;
  }
  @media (max-width: $tablet) {
    margin-bottom: 96px;
  }
  @media (max-width: $mobile) {
    margin-bottom: 73px;
  }
  @media (max-width: $mobileSmall) {
    margin-bottom: 50px;
  }

  &__content {
    display: flex;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 144px;

    @media (max-width: $pc) {
      gap: 120px;
    }
    @media (max-width: $tablet) {
      gap: 97px;
    }
    @media (max-width: $mobile) {
      gap: 74px;
    }
    @media (max-width: $mobileSmall) {
      gap: 50px;
    }
  }
}
</style>