<template>
    <FaqDesign :faqs="faqData" />
</template>

<script setup lang="ts">

const faqData = ref([
    {
        header: 'What is a Transit Visa?',
        content: 'A Transit Visa is used by travelers who are passing through the country and not staying for an extended period. It’s typically valid for a short duration.'
    },
    {
        header: 'What do I need to apply for a Dubai Visa?',
        content: 'To apply for a Dubai Visa, you need valid documentation such as a passport, proof of residency, and potentially additional paperwork depending on the visa type.'
    },
    // Add more FAQ objects as needed
]);


</script>
