<template>
    <div id="faq" class="card">
        <div class="bg-[#3453f50a] py-10 mt-4 lg:mt-8 ">
            <div class="custom-container ">
                <main>
                    <p class="text-[#578FFF] text-lg font-semibold	underline tracking-wide mb-4">FREQUENTLY ASKED
                        QUESTION </p>
                    <h1
                        class="font-semibold mb-5 text-2xl md:text-3xl lg:text-4xl drop-shadow-2xl flex gap-4">
                        <img src="/images/faqs.png" alt="question&Answer" class="w-[40px]" /> FAQ's
                    </h1>
                    <Accordion :activeIndex="0" multiple="false">
                        <AccordionTab v-for="(faq, index) in faqs" :key="index" :header="faq.header" :pt="{
                            root: { class: 'text-[#111] shadow-md overflow-hidden m-0' },
                            header: { class: 'group' },
                            headeraction: { class: 'bg-white !font-extrabold flex align-center justify-between rounded-none' },
                            headericon: { class: 'order-2 !font-medium text-black group-hover:opacity-60 w-[30px] h-[30px] p-[5px] border border-[#737373] rounded-[50%] ' },
                            headertitle: { class: '!font-medium leading-6 text-black group-hover:opacity-60' },
                            content: { class: 'bg-[#ffc10717] shadow-md border-l-2 border-l-blue-500 rounded-none' }
                        }">
                            {{ faq.content }}
                        </AccordionTab>
                    </Accordion>
                </main>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    faqs: {
        type: Array,
        default: () => []
    }
});

const { faqs } = props;
</script>