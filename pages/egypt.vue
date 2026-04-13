<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/egypt.svg" countryName="Egypt Visa" />
        <DetailSelectBox selectedCountry="Egypt" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Egypt Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist Visa (Popular)" traveller=""
                            img="/images/detail/card/egypt1.jpg" processingTime="Upto 10-15 days" stayPeriod="N/A"
                            validity="30 days" entry="Single" fees="2,000" />
                        <DetailCard visaType="Business Visa" traveller="" img="/images/detail/card/egypt2.jpg"
                            processingTime="Upto 10-15 days" stayPeriod="N/A" validity="30 days" entry="Single"
                            fees="3,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Egypt" :visaOptions="['Tourist Visa(Popular)', 'Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist Visa (Popular)', validity: '30 days', maximumStay: 'N/A', processingTime: 'Upto 10-15 days' },
            { visa: 'Business Visa', validity: '30 days', maximumStay: 'N/A', processingTime: 'Upto 10-15 days' }
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 10-15 Working Days',
    subTitle: 'Must have Documents for Egypt Tourist Visa:',
    items: [
        'After your booking is confirmed, our Visa experts will reach out to inform you about the necessary documents needed for verification.',
        'Passports must remain valid for at least 6 months beyond the date of your return to your origin country.',
        'Please note that the embassy may adjust processing times without prior notice, and visa approvals may occur earlier or later than the usual processing timeframe due to various factors at the embassy’s discretion.',
        'ExploreZap does not guarantee visa approval as it is entirely at the discretion of the embassy.'
    ],
};

const visaDetails = {
    title: 'Egypt Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Egypt Visa (Single & Multiple entry). We are one of the leading Egypt Visa Experts offering Egypt visa for Indians at the lowest prices and with minimum documentation. Apply for your Egypt Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Do I need to personally submit the application?',
        content: 'No, your application can be submitted by a travel agent or any representative on your behalf.'
    },
    {
        header: 'Is it necessary to send my original passport with the application?',
        content: 'Yes, the Egypt Embassy/Consulate requires your original passport along with the visa application so that the visa can be stamped onto it.'
    },
    {
        header: 'How long does my passport need to be valid to apply for a tourist visa?',
        content: 'Your passport must be a 10-year validity passport and have at least 6 months of validity remaining beyond your intended period of stay in the visiting country.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>