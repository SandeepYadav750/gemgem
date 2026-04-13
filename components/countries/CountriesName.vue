<template>
    <div class="custom-container">
        <div class="card my-4 lg:my-8">
            <Carousel :value="product" :numVisible="6" :numScroll="1" :showNavigators="false" circular
                :autoplayInterval="3000" :responsiveOptions="responsiveOptions">
                <template #item="slotProps">
                    <div class="mx-4 p-1 group">
                        <NuxtLink :to="slotProps.data.link" class="flex flex-col gap-4 text-center">
                            <div
                                class="text-center rounded-[50%] shadow-[0px_8px_28px_rgb(0_0_0_/_20%)] overflow-hidden">
                                <img :src="slotProps.data.image" alt="country image" format="webp" loading="lazy"
                                    class="object-cover w-full h-full group-hover:scale-110	overflow-hidden transition ease-in-out duration-300 group-hover:-translate-1" />
                            </div>
                            <h4 class="text-lg font-bold">{{ slotProps.data.label }}</h4>
                        </NuxtLink>
                    </div>
                </template>
            </Carousel>
        </div>
    </div>
</template>

<script setup>

const product = ref([
    {
        label: 'Australia',
        image: '/images/country/australia.png',
        link: '/australia',
    },
    // {
    //     label: 'Europe',
    //     image: '/images/country/europe.png',
    //     link: '/europe'
    // },
    {
        label: 'London(UK)',
        image: '/images/country/uk.png',
        link: '/london(uk)'
    },
    {
        label: 'China',
        image: '/images/country/china.png',
        link: '/china'
    },
    {
        label: 'Russia',
        image: '/images/country/russia.png',
        link: '/russia'
    },
    {
        label: 'USA',
        image: '/images/country/usa.png',
        link: '/usa'
    },
    {
        label: 'Vietnam',
        image: '/images/country/vietnam.png',
        link: '/vietnam'
    },
    {
        label: 'Egypt',
        image: '/images/country/egypt.png',
        link: '/egypt'
    },
    {
        label: 'Indonesia',
        image: '/images/country/indonesia.png',
        link: '/indonesia'
    },
    {
        label: 'UAE',
        image: '/images/country/uae.png',
        link: '/uae'
    },
    {
        label: 'Thailand',
        image: '/images/country/thailand.png',
        link: '/thailand'
    },
    {
        label: 'Singapore',
        image: '/images/country/singapore.png',
        link: '/singapore'
    },
    {
        label: 'Georgia',
        image: '/images/country/georgia.png',
        link: '/georgia'
    },
    {
        label: 'Kenya',
        image: '/images/country/kenya.png',
        link: '/kenya'
    },
    {
        label: 'Cambodia',
        image: '/images/country/cambodia.png',
        link: '/cambodia'
    },
    // Add more products as needed
]);

const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 6,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 5,
        numScroll: 1,
    },
    {
        breakpoint: '767px',
        numVisible: 3,
        numScroll: 1,
    },
    {
        breakpoint: '575px',
        numVisible: 2,
        numScroll: 1
    }
]);

</script>