<template>
    <footer class=" bg-[#000B30] lg:px-24 xl:px-32 py-8 p-4 ">
        <div class=" md:flex  md:flex-row justify-between items-center">
            <NuxtLink to="https://explorezap.com" aria-label="logo of explore zap">
                <img src="/images/Logo.svg" sizes="80px md:96px" class="m-auto md:m-0" alt="logo" format="webp"/>
            </NuxtLink>
            <nav>
                <ul class="text-white flex gap-x-8 gap-y-4 flex-wrap text-xs  sm:text-sm mt-8 justify-center">
                    <li v-for="item in navItems" :key="item.path">
                        <NuxtLink :to="item.path">
                            <p class="hover:text-indigo-400">{{ item.title }}</p>
                        </NuxtLink>
                    </li>
                </ul>
            </nav>
        </div>
        <Divider type="solid" :pt="{
            root: { class: ' bg-white h-[1px]' }
        }" />

        <p class="text-center text-gray-400 text-xs sm:text-xs mt-6 md:mt-0">Copyright All Rights Reserved © 2024</p>
    </footer>
    <div v-if="visible"
        class="hidden md:block fixed bottom-5 right-6 z-[999] w-10 h-10 bg-[#0156f7] text-center rounded-xl cursor-pointer hover:shadow-xl"
        @click="scrollToTop">
        <div class="flex flex-row w-full h-full items-center justify-center text-white">
            <i class="pi pi-angle-up"></i>
        </div>
    </div>

</template>

<script setup>

// Back to top
const visible = ref(false);

const handleScroll = () => {
    visible.value = window.scrollY > 300;
};

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});


const navItems = [
    {
        title: "About Us",
        path: "https://explorezap.com/about-us.php"
    },
    // {
    //     title: "FAQs",
    //     path: "/content/faqs"
    // },
    // {
    //     title: "Contact Us",
    //     path: "/content/contact"
    // },
    {
        title: "Privacy Policy",
        path: "https://explorezap.com/privacy-policy.php"
    },
    {
        title: "Terms & Conditions",
        path: "https://explorezap.com/terms-and-conditions.php"
    },
    {
        title: "Refunds and Cancelation",
        path: "https://explorezap.com/refund-&-cancellation-policy.php"
    }
]

</script>