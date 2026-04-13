<template>
    <div class="md:hidden fixed bottom-0 z-50 w-full bg-[#3F65E6] rounded-t-xl">
        <ul class="flex w-full items-center justify-between h-14 ">
            <li class="text-white flex-1 text-center p-4 border-r ">
                <NuxtLink to="#queryForm" class="flex justify-center items-center hover:underline">
                    Apply Now
                </NuxtLink>
            </li>
            <li class="text-white flex-1 p-4 border-r">
                <NuxtLink to="tel:8448740369" class="flex justify-center items-center">
                    <img src="/images/call.svg" sizes="10px" alt="Call" format="webp" loading="lazy"/>
                </NuxtLink>
                <!-- <a href="tel:9315939931">+91-9315939931 (Mon - Fri , 10AM - 6PM)</a> -->
            </li>
            <li class="text-white flex-1 text-center p-4">
                <a href="https://wa.me/918448740369?text=Hello,%20ExploreZap" target="_blank" rel="noopener noreferrer"
                    class="flex justify-center items-center">
                    <img src="/images/whatsapp.svg" sizes="4px" alt="WhatsApp" format="webp" loading="lazy"/>
                </a>
            </li>
        </ul>
    </div>
</template>
