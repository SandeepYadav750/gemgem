<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/kenya.svg" countryName="Kenya Visa" />
        <DetailSelectBox selectedCountry="Kenya" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Kenya Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Single Entry Tourist Visa" traveller=""
                            img="/images/detail/card/kenya1.jpg" processingTime="Upto 2 days"
                            stayPeriod="As per Embassy" validity="3 Months" entry="Single" fees="2,000" />
                        <DetailCard visaType="Single Entry Business Visa" traveller=""
                            img="/images/detail/card/kenya2.jpg" processingTime="Upto 2 days" stayPeriod="72 hours"
                            validity="3 Months" entry="Single" fees="2,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Kenya"
                            :visaOptions="['Single Entry Tourist Visa', 'Single Entry Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Single Entry Tourist Visa', validity: '3 Month', maximumStay: 'As per Embassy', processingTime: 'Upto 2 days' },
            { visa: 'Single Entry Business Visa', validity: '3 Month', maximumStay: '72 hours', processingTime: 'Upto 2 days' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes Upto 2 working Days',
    subTitle: 'Must have Documents for Kenya Tourist Visa:',
    items: [
        'After your booking is confirmed, our visa experts will reach out to you to discuss the documents needed for verification.',
        'Your passport must remain valid for at least 6 months after your return to your home country.',
        'Please be aware that the embassy may adjust processing times without prior notification, and visa approvals may vary due to factors at the embassy’s discretion.',
        'ExploreZap does not guarantee visa approval, as it is entirely determined by the embassy.',
        'Additionally, travelers are required to carry an original Yellow Fever Certificate (YFC) during their travel.',
    ],
};

const visaDetails = {
    title: 'Kenya Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Kenya Visa (Single & Multiple entry). We are one of the leading Kenya Visa Experts offering Kenya visa for Indians at the lowest prices and with minimum documentation. Apply for your Kenya Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Do I need to personally apply?',
        content: 'No, a travel agent or another representative can submit your application on your behalf.'
    },
    {
        header: 'How long must my passport be valid to apply for a tourist visa?',
        content: `Your passport should have a 10-year validity and must be valid for at least 6 months beyond your planned stay in the visiting country.`
    },
    {
        header: 'Is it necessary to send my original passport with the application?',
        content: 'No, for a Kenya visa, which is an E-Visa, there is no need to send your original passport.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>