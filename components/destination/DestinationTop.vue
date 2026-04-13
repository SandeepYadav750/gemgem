<template>
    <div class="custom-container my-4 lg:my-8">
        <CommonHeading title="Explore Popular Destinations" />
        <Carousel :value="products" :numVisible="4" :numScroll="1" :showNavigators="false"
            :responsiveOptions="responsiveOptions">
            <template #item="slotProps">
                <div class="m-2 mx-4">
                    <NuxtLink :to="slotProps.data.link">
                        <div
                            class="group shadow-[0px_0px_23px_rgb(0_0_0_/_10%)] hover:shadow-md rounded-2xl overflow-hidden">
                            <div class="overflow-hidden relative">
                                <img alt="destinations" :src="slotProps.data.image" format="webp" loading="lazy"
                                    class="w-full group-hover:scale-110 transition ease-in-out duration-500 group-hover:-translate-1" />
                                <span
                                    class="absolute left-0 bottom-6 bg-gradient-to-r from-[#F4CE73] to-[#79CCBF] rounded-r-lg p-2 text-[#1D2E77] text-sm font-bold">53K+
                                    Visas on Time</span>
                            </div>
                            <div class="p-4">
                                <p class="flex items-center justify-between text-base font-bold">
                                    {{ slotProps.data.label }}
                                    <span class="text-[#888888]"><s>₹ {{ slotProps.data.discountPrice }} /-</s></span>
                                </p>
                                <div class="flex flex-col items-center justify-center gap-2 mt-2">
                                    <p class="text-[#7C93F5] text-3xl font-bold ">₹ {{ slotProps.data.newPrice }} /-</p>
                                    <p class="font-bold text-lg ">{{ slotProps.data.continent }} </p>
                                    <p class="font-bold text-xs ">Apply now for guaranteed visa on</p>
                                    <p
                                        class="flex items-center justify-center gap-2 text-white text-xs font-bold bg-[#7C93F5] p-2 px-4 rounded-full">
                                        <img src="/images/destination/time-clock.svg" alt="timeClock"
                                            sizes="20px" />
                                        Get Your Visa In {{ slotProps.data.proceesingTime }} Days
                                    </p>
                                </div>
                            </div>
                        </div>
                    </NuxtLink>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const products = ref([
    {
        label: 'UAE',
        image: '/images/destination/destination1.png',
        discountPrice: '800',
        newPrice: '500',
        continent: 'Asia',
        proceesingTime: '5',
        link: '/uae'
    },
    {
        label: 'China',
        image: '/images/destination/destination2.png',
        discountPrice: '12,950',
        newPrice: '10,000',
        continent: 'Asia',
        proceesingTime: '4',
        link: '/china'
    },
    {
        label: 'london(UK)',
        image: '/images/destination/london.png',
        discountPrice: '12,950',
        newPrice: '10,000',
        continent: 'Europe',
        proceesingTime: '10',
        link: '/london(uk)'
    },
    {
        label: 'Australia',
        image: '/images/destination/australia.png',
        discountPrice: '9,999',
        newPrice: '8,000',
        continent: 'Australia',
        proceesingTime: '20',
        link: '/australia'
    },
    {
        label: 'USA',
        image: '/images/destination/usa.png',
        discountPrice: '12,950',
        newPrice: '10,000',
        continent: 'North America',
        proceesingTime: '3',
        link: '/usa'
    },
    // Add more products as needed
]);

const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
]);

</script>

<style scoped>
/* .custom-container {
    padding: 20px;
  } */
</style>