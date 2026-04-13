<template>
    <div class="bg-cover bg-center w-full h-min-[300px]" style="background-image: url(../images/bg/bannerDetail.png)">
        <div class="custom-container">
            <div class="flex gap-4 p-4 py-10">
                <div class="md:w-6/12 lg:w-5/12">
                    <div class="flex flex-col gap-4">
                        <div class="flex items-center gap-4">
                            <img :src="img" alt="country" class="w-[52px] md:w-[92px]" format="webp"/>
                            <h1 class="text-white font-bold text-2xl md:text-4xl">{{ countryName }}</h1>
                        </div>
                        <div class="flex items-center justify-end mr-6">
                            <div class="inline-flex gap-2 text-white rounded-lg bg-[#8bd39940] p-4 text-xs md:text-sm">
                                <img src="/images/detail/check.svg" alt=" checked icon" format="webp"
                                    class="w-[23px]" />99.2% Visas Approved before Time
                            </div>
                        </div>
                        <div class="hidden md:flex items-center">
                            <div class="inline-flex gap-2 text-white rounded-lg bg-[#2656ff40] p-4 text-xs md:text-sm">
                                <img src="/images/detail/simplifiying.svg" alt="simplifiying icon" format="webp"
                                    class="w-[23px] " />Simplifying Your Visa Process, Every Step of the Way.
                            </div>
                        </div>
                    </div>
                </div>
                <div class="hidden md:flex items-center md:w-6/12 lg:w-3/12">
                    <div class="text-lg text-center font-bold text-white">Let's take you to your dream destination so
                        you can live
                        your adventure.</div>
                </div>
                <div class=" hidden lg:flex items-end lg:w-4/12">
                    <img src="/images/detail/building.svg" alt="country" class="w-full" format="webp"/>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

defineProps<{
    img?: string,
    countryName?: string,
}>();

</script>