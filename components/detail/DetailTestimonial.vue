<template>
    <div class="bg-[#eb662b0d]">
        <div class="custom-container py-4 md:py-8">
            <div class="lg:flex items-center justify-center">
                <div class="lg:w-6/12">
                    <div class="flex flex-col gap-2 md:gap-4 md:w-10/12 lg:w-6/12">
                        <h4 class="text-[#578FFF] text-lg font-semibold	underline">Testimonials</h4>
                        <h1 class="text[#252B42] text-2xl md:text-5xl font-bold	">What people say about Us.</h1>
                    </div>
                </div>
                <div class="lg:w-6/12 ">
                    <Carousel :value="users" :numVisible="1" :numScroll="1" :showIndicators="false"
                        orientation="vertical" :pt="{
                            itemscontent: { class: 'min-h-[420px] lg:min-h-[400px]' }
                        }">
                        <template #item="slotProps">
                            <div class="relative mt-5 md:m-10 ">
                                <Avatar :image="slotProps.data.image"
                                    class="absolute z-10 -top-4 md:-top-10 left-[44%] md:-left-10" size="xlarge"
                                    shape="circle" />
                                <!-- <Avatar icon="pi pi-user" class="absolute z-10 -top-4 md:-top-10 left-[44%] md:-left-10"
                                    size="xlarge" shape="circle" /> -->
                                <div
                                    class="p-10 pt-16 shadow-[0px_0px_20px_rgb(0_0_0_/_10%)] rounded-lg md:rounded-br-[50px] bg-white w-full md:w-9/12 flex flex-col gap-6 md:after:content-[''] md:after:w-9/12 after:h-full after:-z-10 md:after:absolute after:-bottom-10  after:left-10 after:rounded-lg after:rounded-br-[50px] after:border-2 after:border-solid after:border-[#e2e2e2]">
                                    <p class="text-[#5E6282] font-medium text-lg">“{{ slotProps.data.des }}”</p>
                                    <div class="">
                                        <p class="text-[#5E6282] text-base font-extrabold">{{ slotProps.data.name }}</p>
                                        <p class="text-[#5E6282] font-bold text-sm">{{ slotProps.data.designation }}</p>
                                        <p class="text-[#5E6282] font-bold text-xs">{{ slotProps.data.address }}</p>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </Carousel>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

const users = ref([
    {
        name: 'Priya',
        image: '../../images/detail/testimonial/priya.png',
        des: 'ExploreZap made getting my visa super easy and stress-free. Their site was simple to use, and support was always there when I needed it.',
        address: 'Delhi, India',
        designation: 'Software Engineer'
    },
    {
        name: 'Rudra Pratap Singh',
        image: '../../images/detail/testimonial/rudra.png',
        des: 'ExploreZap is the best for quick and easy visa applications. They reminded me of everything, and I got my approval faster than expected.',
        address: 'Rajasthan, India',
        designation: 'Marketing Manager'
    },
    {
        name: 'Arpita',
        image: '../../images/detail/testimonial/arpita.png',
        des: 'ExploreZap made the visa process a breeze with clear steps and updates. It saved me so much time and effort.',
        address: 'Mumbai, India',
        designation: 'Graphic Designer'
    },
    {
        name: 'Vikram',
        image: '../../images/detail/testimonial/vikram.png',
        des: 'ExploreZap made applying for a visa quick and stress-free. Their easy-to-use site and helpful support team were great.',
        address: 'Kolkata, India',
        designation: 'Financial Analyst'
    },
    {
        name: 'Sunita',
        image: '../../images/detail/testimonial/sunita.png',
        des: 'ExploreZap is a game-changer for visas with clear steps and online tracking. The process was super fast and easy.',
        address: 'Banglore, India',
        designation: 'Financial Analyst'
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

<style scoped></style>