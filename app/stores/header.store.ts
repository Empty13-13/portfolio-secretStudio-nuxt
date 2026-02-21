import {useRoute} from "vue-router";
import {ref} from "vue";


export const useHeaderStore = defineStore('headerStore', () => {
  const isMobileShowBody = ref(false)

  function isHomeHeader() {
    const router = useRoute()
    return router.name === 'home'
  }

  return {
    isMobileShowBody,
    isHomeHeader,
  }
})