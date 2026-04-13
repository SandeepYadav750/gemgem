<template>
    <div class="w-full md:w-6/12 md:px-2 mb-4">
        <div id="visas" class="rounded-lg bg-white overflow-hidden hover:shadow-md shadow-[0px_8px_28px_rgb(0_0_0_/_10%)]">
            <NuxtLink to="#queryForm">
                <div class="flex items-start justify-between bg-[#7C93F5] p-4">
                    <div class="relative pb-6 text-white">{{ visaType }}
                        <div class="absolute bottom-2 text-xs text-white">{{ traveller }}</div>
                    </div>
                    <NuxtLink to="#queryForm"
                        class="bg-[#3F65E6] text-white py-2 px-4 rounded-md text-xs hover:shadow-[0px_0px_12px_rgb(0_0_0_/_50%)] ">
                        Apply Now
                    </NuxtLink>
                </div>
                <div class="p-4">
                    <img :src="img" alt="card" class="w-full rounded-lg" format="webp" loading="lazy"/>
                    <div class="my-4 flex flex-col gap-4">
                        <div class="flex items-center justify-between">
                            <p class="text-[#888888] text-base">Processing Time</p>
                            <span class="font-bold text-base">{{ processingTime }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <p class="text-[#888888] text-base">Stay Period</p>
                            <span class="font-bold text-base">{{ stayPeriod }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <p class="text-[#888888] text-base">Validity</p>
                            <span class="font-bold text-base">{{ validity }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <p class="text-[#888888] text-base">Entry</p>
                            <span class="font-bold text-base">{{ entry }}</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <p class="text-[#888888] text-base">Fees</p>
                            <span class="font-bold text-base text-[#7C93F5]">₹{{ fees }}/-</span>
                        </div>
                    </div>
                </div>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">

defineProps<{
    visaType?: string,
    traveller?: string
    img?: string,
    processingTime?: string,
    stayPeriod?: string,
    validity?: string,
    entry?: string,
    fees?: string,
}>();


</script>

<style scoped></style>