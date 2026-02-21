import {useRoute} from "vue-router";
import {ref} from "vue";


export const useHeaderStore = defineStore('headerStore', () => {
  const isMobileShowBody = ref(false)

  function isHomeHeader() {
    const route = useRoute()
    return route.name === 'index'
  }

  return {
    isMobileShowBody,
    isHomeHeader,
  }
})