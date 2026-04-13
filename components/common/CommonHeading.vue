<template>
    <div class="mb-4 md:mb-10 text-center md:text-left">
        <h1 class="text-xl md:text-xl font-extrabold ">{{ title }}</h1>
        <p class="text-base">{{ subTitle }}</p>
    </div>
</template>

<script setup lang="ts">

defineProps<{
    title?: string;
    subTitle?: string;
}>();

</script>

<style scoped></style>