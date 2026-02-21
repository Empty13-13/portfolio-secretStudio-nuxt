<script setup="">

defineProps({
  direction:{
    type:Number,
    required:false,
    default:0,
  },
  color:{
    type:String,
    required:false,
    default:"#231F20",
  },
  width:{
    type:Number,
    required:false,
    default:15,
  },
  height:{
    type:Number,
    required:false,
  },
})

</script>

<template>
  <svg :width="width" :height="height?height:width*0.6" viewBox="0 0 15 9" fill="none"
       xmlns="http://www.w3.org/2000/svg"
       :style="`transform: rotate(${direction*90}deg)`"
  >
    <path d="M14.5 4.5H0.5M14.5 4.5L10.5 0.5M14.5 4.5L10.5 8.5" :stroke="color" stroke-linecap="round"
          stroke-linejoin="round"/>
  </svg>
</template>