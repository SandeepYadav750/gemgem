<template>
    <div class="my-4 mt-0 lg:mt-0 lg:my-8">
        <div class="w-full h-full block">
            <img :src="img" alt="poster" class="w-full h-full" format="webp" loading="lazy"/>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    img?: string
}>();
</script>

<style scoped></style>