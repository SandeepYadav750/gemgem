<template>
  <div>
    <h2 class="text-2xl text-[#192e6a] font-semibold inline-block">
      {{ title }}
      <Divider class=" h-0.5 w-10/12 text-red-500 bg-[#192e6a]"></Divider>
    </h2>
    <p class=" grid gap-4 items-center justify-center grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
      <slot />
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
}>()

</script>