<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="../../images/detail/countryLogo/vietnam.svg" countryName="Vietnam Visa" />
        <DetailSelectBox selectedCountry="Vietnam" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Vietnam Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist eVisa" traveller="" img="../../images/detail/card/vietnam.jpg"
                            processingTime="Upto 4-5 days" stayPeriod="30 days" validity="30 days" entry="Single"
                            fees="1,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Vietnam" :visaOptions="['Tourist eVisa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist eVisa', validity: '30 days', maximumStay: '30 Days', processingTime: 'Upto 4-5 days' }
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="../../images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes Upto 4-5 Days',
    subTitle: 'Must have Documents for Vietnam Tourist Visa:',
    items: [
        'After receiving your booking, a Visa Consultant will contact you to gather further documentation. ',
        'Once your visa is approved, it will be sent to you via email and uploaded to the ExploreZap website.',
    ],
};

const visaDetails = {
    title: 'Vietnam Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Vietnam Visa (Single & Multiple entry). We are one of the leading Vietnam Visa Experts offering Vietnam visa for Indians at the lowest prices and with minimum documentation. Apply for your Vietnam Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '../../images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Do I need to provide my original passport to obtain a Vietnam visa?',
        content: 'No, an original passport is not required for processing. Only upload soft copies of the documents.'
    },
    {
        header: 'How long does it take to get a visa?',
        content: 'Typically, the embassy approves visas within 3-5 working days.'
    },
    {
        header: 'When can we enter Vietnam and how long can we stay?',
        content: 'You can enter Vietnam at any time within the 90-day validity period of the visa and stay for a maximum of 30 days from the date of entry.'
    },
    {
        header: 'Why does ExploreZap submit applications 30 days before the date of travel?',
        content: 'The Vietnam embassy accepts visa applications for travel dates within 30 days from the current date. Although you can apply at any time, ExploreZap ensures to send the application 30 days before your departure to ensure timely processing.'
    },
    {
        header: 'When is the best time to apply for a visa?',
        content: 'You can apply for a visa at any time via ExploreZap. However, documents are sent to the embassy for processing only 30 days before your departure to ensure the visa is valid at the time of your travel.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>