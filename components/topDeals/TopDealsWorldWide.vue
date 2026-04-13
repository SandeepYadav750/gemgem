<template>
    <div class="bg-[#4a43c40d] py-10 my-4lg:my-8">
        <div class="custom-container ">
            <CommonHeading title="Top Deals Worldwide" />
            <Carousel :value="products" :numVisible="5" :numScroll="1" :showNavigators="false"
                :responsiveOptions="responsiveOptions">
                <template #item="slotProps">
                    <div class="m-2 mx-4">
                        <NuxtLink :to="slotProps.data.link">
                            <div class="shadow-[0px_0px_5px_rgb(0_0_0_/_20%)] rounded-2xl overflow-hidden">
                                <img alt="destinations" :src="slotProps.data.image" class="w-full" format="webp" loading="lazy"/>
                                <div class="relative p-4 text-center bg-white">
                                    <div
                                        class="absolute z-20 -translate-x-2/4 -translate-y-2/4 -top-[0]  left-[50%] border-4 border-white p-4 bg-[#4A43C4] rounded-[50%] text-white text-center text-sm w-[110px] h-[110px]">
                                        UPTO <br /><span class="text-lg"> {{ slotProps.data.off }}%</span><br /> OFF
                                    </div>
                                    <p class="text-base font-bold mt-12">
                                        {{ slotProps.data.label }}
                                    </p>
                                    <p class="text-[#4A59A6] font-bold my-2">
                                        {{ slotProps.data.tour }}+ Tours
                                    </p>
                                </div>
                            </div>
                        </NuxtLink>
                    </div>
                </template>
            </Carousel>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const products = ref([
    {
        label: 'Europe',
        image: '/images/topdeals/europe.png',
        tour: '100',
        off: '40',
        link: '#'
    },
    {
        label: 'Asia',
        image: '/images/topdeals/asia.png',
        tour: '100',
        off: '35',
        link: '#'
    },
    {
        label: 'North America',
        image: '/images/topdeals/nAmerica.png',
        tour: '100',
        off: '30',
        link: '#'
    },
    {
        label: 'south America',
        image: '/images/topdeals/sAmerica.png',
        tour: '100',
        off: '40',
        link: '#'
    },
    {
        label: 'Africa',
        image: '/images/topdeals/africa.png',
        tour: '100',
        off: '20',
        link: '#'
    },
    // Add more products as needed
]);

const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 4,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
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