<!-- pages/cities.vue -->
<template>
    <div class="custom-container my-4 lg:my-8">
        <div
            class="flex flex-wrap md:flex-nowrap gap-4 md:gap-10 bg-white shadow-[0px_8px_28px_rgb(0_0_0_/_10%)] rounded-lg p-4">
            <div class="w-full md:w-4/12">
                <label class="md:hidden font-bold text-lg mb-4">Select Country</label>
                <div class="flex bg-white text-black  border rounded-md cursor-pointer" @change="navigateToCity">
                    <select id="city-select" v-model="selectedCity"
                        class="outline-none	rounded-md w-[97%] p-4 cursor-pointer font-bold bg-white">
                        <option value="" disabled class="text-gray-500 ">{{ selectedCountry }}</option>
                        <option v-for="city in filteredCities" :key="city.value" :value="city.value"
                            class="p-2 text-sm cursor-pointer">
                            {{ city.name }}
                        </option>
                    </select>
                    <div class="w-[3%] p-4 "></div>
                </div>
            </div>
            <div class="w-full md:w-8/12">
                <div
                    class="flex flex-row  gap-4 items-center justify-between md:justify-between overflow-x-auto bg-white p-2 md:px-4 w-full">
                    <NuxtLink :to="`#visas`"
                        class="flex-shrink-0 px-4 py-2 font-medium text-sm whitespace-nowrap cursor-pointer border border-[#dcdcdc] rounded-full hover:bg-[#0156f7] hover:text-white  active:bg-[#0156f7] active:text-white">
                        Type of Visas
                    </NuxtLink>
                    <NuxtLink to="#documents"
                        class="flex-shrink-0 px-4 py-2 font-medium text-sm whitespace-nowrap cursor-pointer border border-[#dcdcdc] rounded-full hover:bg-[#0156f7] hover:text-white">
                        Documents

                    </NuxtLink>
                    <NuxtLink to="#process"
                        class="flex-shrink-0 px-4 py-2 font-medium text-sm whitespace-nowrap cursor-pointer border border-[#dcdcdc] rounded-full hover:bg-[#0156f7] hover:text-white">
                        Process

                    </NuxtLink>
                    <NuxtLink to="#sampleVisa"
                        class="flex-shrink-0 px-4 py-2 font-medium text-sm whitespace-nowrap cursor-pointer border border-[#dcdcdc] rounded-full hover:bg-[#0156f7] hover:text-white">
                        Sample Visa

                    </NuxtLink>
                    <NuxtLink to="#faq"
                        class="flex-shrink-0 px-4 py-2 font-medium text-sm whitespace-nowrap cursor-pointer border border-[#dcdcdc] rounded-full hover:bg-[#0156f7] hover:text-white">
                        FAQ'S
                    </NuxtLink>
                    <!-- <NuxtLink :to="`/${countryLink?.toLowerCase()}/#faq`">
                        <div class="font-bold text-sm p-2 px-4 cursor-pointer hover:border-b boder-b-[#000] flex-[0_0_auto]">FAQ'S</div>
                    </NuxtLink> -->
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps<{
    selectedCountry?: string;
    selectedCountryLink?: string
}>();

const cities = ref([
    { name: 'Australia', value: 'australia', link: '/australia' },
    { name: 'Cambodia', value: 'cambodia', link: '/cambodia' },
    { name: 'China', value: 'china', link: '/china' },
    { name: 'Egypt', value: 'egypt', link: '/egypt' },
    { name: 'Georgia', value: 'georgia', link: '/georgia' },
    { name: 'Indonesia', value: 'indonesia', link: '/indonesia' },
    { name: 'Kenya', value: 'kenya', link: '/kenya' },
    { name: 'London(UK)', value: 'london(uk)', link: '/london(uk)' },
    { name: 'Russia', value: 'russia', link: '/russia' },
    { name: 'Singapore', value: 'singapore', link: '/singapore' },
    { name: 'Thailand', value: 'thailand', link: '/thailand' },
    { name: 'UAE', value: 'uae', link: '/uae' },
    { name: 'USA', value: 'usa', link: '/usa' },
    { name: 'Vietnam', value: 'vietnam', link: '/vietnam' },
    // { name: 'Europe', value: 'europe', link: '/europe' },
    // { name: 'Dubai', value: 'dubai', link: '/dubai' },
]);

const selectedCity = ref('');
const router = useRouter();
const route = useRoute();

const currentCity = computed(() => {
    return route.path.split('/').pop(); // Assuming the city name is the last part of the URL
});

const filteredCities = computed(() => {
    return cities.value.filter(city => city.value !== currentCity.value);
});

const navigateToCity = () => {
    if (selectedCity.value) {
        const selectedCityInfo = cities.value.find(city => city.value === selectedCity.value);
        if (selectedCityInfo) {
            router.push(selectedCityInfo.link);
        }
    }
};

// Computed property to determine the appropriate country link
const countryLink = computed(() => {
    return props.selectedCountryLink?.toLowerCase() || props.selectedCountry?.toLowerCase();
});

//common button
const isVisible = ref(false);

const handleScroll = () => {
    const scroll = window.scrollY;
    isVisible.value = scroll > 300;
};


onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});


</script>
