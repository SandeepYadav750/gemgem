<template>
    <div id="documents" class="custom-container my-4 lg:my-8">
        <div class="rounded-lg bg-white overflow-hidden shadow-[0px_8px_28px_rgb(0_0_0_/_10%)] p-8">
            <div class="mb-4">
                <CommonHeading title="Documents Required"
                    subTitle="Please ensure all documents are uploaded to the ExploreZap Website before payment." />
            </div>
            <div class="md:flex gap-6">
                <div
                    class="rounded-lg overflow-hidden shadow-[0px_0px_5px_rgb(0_0_0_/_15%)] p-8 flex flex-col gap-2 mb-4">
                    <img src="/images/detail/passport.png" alt="passport" class="w-[30px]" format="webp" loading="lazy"/>
                    <div>
                        <h2 class="font-bold text-lg">Passport Front Side</h2>
                        <p class="text-[#888888] text-sm text-justify">Upload a colour copy of the front side of your
                            passport. The passport must be valid for at least 6 months beyond the return date.
                            ExploreZap does not guarantee visa approval and is at the discretion of the embassy</p>
                    </div>
                </div>
                <div
                    class="rounded-lg overflow-hidden shadow-[0px_0px_5px_rgb(0_0_0_/_15%)] p-8 flex flex-col gap-2 mb-4">
                    <img src="/images/detail/passport.png" alt="passport" class="w-[30px]" format="webp" loading="lazy"/>
                    <div>
                        <h2 class="font-bold text-lg">Passport Back Side</h2>
                        <p class="text-[#888888] text-sm text-justify">Upload a colour copy of the back side of your
                            passport. Ensure the passport's validity extends for 6 months past the return date.
                            ExploreZap does not guarantee visa approval, which is determined solely by the embassy.</p>
                    </div>
                </div>
            </div>
            <div class="my-4 mt-8">
                <CommonHeading title="Identity Photo Requirements" />
                <div class="flex flex-col md:flex-row gap-6 md:gap-12 justify-between">
                    <div class="text-center w-full md:w-[50%] lg:w-[25%]">
                        <!-- <div class="h-[200px] bg-[#D9D9D9]"></div> -->
                        <div class="p-2 border rounded-md shadow-[0px_0px_20px_rgb(0_0_0_/_10%)]">
                            <img src="/images/detail/documents/dimension.svg" alt="dimension" class="w-full" format="webp" loading="lazy"/>
                        </div>
                        <h2 class="my-2 text-lg font-bold">Dimensions</h2>
                        <p class="text-[#888888] text-sm">45 mm x 35 mm, with a white background.</p>
                    </div>
                    <div class="text-center w-full md:w-[50%] lg:w-[25%]">
                        <div class="p-2 border rounded-md shadow-[0px_0px_20px_rgb(0_0_0_/_10%)]">
                            <img src="/images/detail/documents/faceFocus.svg" alt="faceFocus" class="w-full" format="webp" loading="lazy"/>
                        </div>
                        <h2 class="my-2 text-lg font-bold">Face Focus</h2>
                        <p class="text-[#888888] text-sm">80% of the photo should focus on the face, which should have a
                            neutral expression.</p>
                    </div>
                    <div class="text-center w-full md:w-[50%] lg:w-[25%]">
                        <div class="p-2 border rounded-md shadow-[0px_0px_20px_rgb(0_0_0_/_10%)]">
                            <NuxtImg src="/images/detail/documents/visibility.svg" alt="visibility" class="w-full" format="webp" loading="lazy"/>
                        </div>
                        <h2 class="my-2 text-lg font-bold">Visibility</h2>
                        <p class="text-[#888888] text-sm">Teeth should not be visible; both ears must be clearly
                            visible.</p>
                    </div>
                    <div class="text-center w-full md:w-[50%] lg:w-[25%]">
                        <div class="p-2 border rounded-md shadow-[0px_0px_20px_rgb(0_0_0_/_10%)]">
                            <NuxtImg src="/images/detail/documents/accessories.svg" alt="accessories" class="w-full"format="webp" loading="lazy" />
                        </div>
                        <h2 class="my-2 text-lg font-bold">Accessories</h2>
                        <p class="text-[#888888] text-sm">No eyeglasses; eyes must be open.</p>
                    </div>
                </div>
            </div>
            <div class="flex flex-col md:flex-row gap-6 md:gap-12 mt-10">
                <div
                    class="w-12/12 md:w-6/12 bg-[#F8F8F8] shadow-[0px_0px_5px_rgb(0_0_0_/_20%)] p-4 md:p-8 flex items-center gap-6 rounded-md">
                    <img src="/images/detail/documents/headgear.png" alt="instructor" format="webp" loading="lazy"
                        class="w-[100px] rounded-full shadow-[0px_8px_28px_rgb(0_0_0_/_14%)]" />
                    <div>
                        <h2 class="font-bold text-lg">Headgear</h2>
                        <p class="text-[#888888] text-sm ">Only acceptable for religious reasons.</p>
                    </div>
                </div>
                <div
                    class="w-12/12 md:w-6/12 bg-[#F8F8F8] shadow-[0px_0px_5px_rgb(0_0_0_/_20%)] p-4 md:p-8 flex items-center gap-6 rounded-md">
                    <img src="/images/detail/documents/quality.svg" alt="instructor" format="webp" loading="lazy"
                        class="w-[100px] rounded-full shadow-[0px_8px_28px_rgb(0_0_0_/_14%)]" />
                    <div>
                        <h2 class="font-bold text-lg">Quality</h2>
                        <p class="text-[#888888] text-sm ">The photo must not be blurry</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped></style>
