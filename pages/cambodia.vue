<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/cambodia.svg" countryName="Cambodia Visa" />
        <DetailSelectBox selectedCountry="Cambodia" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Cambodia Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist eVisa" traveller="" img="/images/detail/card/cambodia.jpg"
                            processingTime="Upto 2-3 days" stayPeriod="30 Days" validity="3 Months" entry="Single"
                            fees="1,500" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Cambodia" :visaOptions="['Tourist eVisa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist eVisa', validity: '3 Months', maximumStay: '30 Days', processingTime: 'Upto 2-3 days' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 2-3 working Days',
    subTitle: 'Must have Documents for Cambodia Tourist Visa:',
    items: [
        'You can enter Cambodia once and stay for up to 30 days from your initial date of entry. You must enter within 30 days from the date your visa is approved.',
        'ExploreZap does not guarantee visa approval, as visa approval is entirely at the discretion of the embassy.',
    ],
};

const visaDetails = {
    title: 'Cambodia Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Cambodia Visa (Single & Multiple entry). We are one of the leading Cambodia Visa Experts offering Cambodia visa for Indians at the lowest prices and with minimum documentation. Apply for your Cambodia Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Can I reapply if my visa is rejected?',
        content: 'You may reapply if your visa is rejected, but be aware that the likelihood of approval may not be high. We typically do not reprocess applications that have previously been rejected.'
    },
    {
        header: 'Can I apply for a visa without having booked my flight tickets?',
        content: `No, confirmed flight tickets are necessary for visa processing.`
    },
    {
        header: 'Do I need to provide my original passport to obtain a Cambodia visa?',
        content: 'No, an original passport is not required for processing. Only upload soft copies of the documents to process your visa.'
    },
    {
        header: 'Is there a specific format required for uploading documents?',
        content: 'Yes, documents should be uploaded in PDF, JPEG, JPG, or PNG formats. Scanned copies are preferred for faster processing.'
    },
    {
        header: 'How does the visa process work at ExploreZap?',
        content: 'Once your booking is confirmed, we will submit your visa application to the embassy 30 days before your scheduled departure. The embassy typically takes 3-5 working days to approve the visa if no additional documents are required. Once approved, the visa will be sent to you via email.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>