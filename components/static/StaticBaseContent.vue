<template>
  <div>
    <h2 class="text-lg lg:text-2xl text-[#192e6a] font-semibold inline-block">
      {{ title }}
      <Divider class=" h-0.5 my-2 w-10/12 text-red-500 bg-[#192e6a]"></Divider>
    </h2>
    <p class="leading-6 lg:leading-8 text-base font-medium	flex flex-col gap-2">
      <slot />
    </p>
  </div>
</template>



<script setup lang="ts">
defineProps<{
  title: string
}>()

</script>