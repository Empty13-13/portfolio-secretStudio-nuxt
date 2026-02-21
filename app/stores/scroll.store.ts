import {ref} from "vue";

export const useScrollStore = defineStore('scroll', () => {
  const actualScrollY = ref(0);

  function getMaxScrollHeight() {
    return 100
    // return +Math.max(
    //   document.body.scrollHeight, document.documentElement.scrollHeight,
    //   document.body.offsetHeight, document.documentElement.offsetHeight,
    //   document.body.clientHeight, document.documentElement.clientHeight
    // ) - +document.documentElement.clientHeight
  }

  function getPercentScrollHeight() {
    const percentage = actualScrollY.value / getMaxScrollHeight() * 100
    if (percentage) {
      return percentage
    } else {
      return 0
    }
  }

  return {
    actualScrollY,
    getMaxScrollHeight,
    getPercentScrollHeight
  }
})