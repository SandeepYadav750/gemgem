<template>
    <div id="docs" class="custom-container my-4 lg:my-8">
        <div class="rounded-lg bg-white overflow-hidden shadow-[0px_8px_28px_rgb(0_0_0_/_10%)] p-8">
            <div class="md:flex gap-2">
                <div class="w-full md:w-9/12">
                    <div class="text-lg font-bold">{{ visaDetails.title }}</div>
                    <ul class="text-[#888888] list-disc pl-10 my-4">
                        <li v-for="(item, index) in visaDetails.items" :key="index">{{ item }}</li>
                    </ul>
                    <p class="text-[#888888]" v-for="(description, index) in visaDetails.descriptions" :key="index">{{
                        description }}</p>
                </div>
                <div class="w-full md:w-3/12">
                    <img :src="visaDetails.imageSrc" alt="visaOffice" class="w-full" format="webp" loading="lazy"/>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

const props = defineProps({
    visaDetails: {
        type: Object,
        required: true
    }
});
</script>

<style scoped></style>
