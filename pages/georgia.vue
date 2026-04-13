<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/georgia.svg" countryName="Georgia Visa" />
        <DetailSelectBox selectedCountry="Georgia" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Georgia Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Georgia Visa (Popular)" traveller=""
                            img="/images/detail/card/georgia.jpg" processingTime="4-5 working days"
                            stayPeriod="Upto 30 days" validity="Upto 120 Days" entry="Multiple" fees="1,500" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Georgia" :visaOptions="['Georgia Visa(Popular)']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Georgia Visa (Popular)', validity: 'Upto 120 Days', maximumStay: 'Upto 30 days', processingTime: '4-5 working days' }
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 4-5 working Days',
    subTitle: 'Must have Documents for Georgia Tourist Visa:',
    items: [
        'After we receive your booking, a Visa Consultant will contact you to request further documentation.',
        'Once your visa is approved, it will be sent to you via email and also uploaded to the ExploreZap website.',
    ],
};

const visaDetails = {
    title: 'Georgia Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Georgia Visa (Single & Multiple entry). We are one of the leading Georgia Visa Experts offering Georgia visa for Indians at the lowest prices and with minimum documentation. Apply for your Georgia Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'What happens if my application for a Georgia eVisa is denied?',
        content: 'If your Georgia eVisa application is denied, you will receive a notification via email. In this case, you have the option to apply for a regular visa or reapply for the eVisa if you meet the eligibility criteria.'
    },
    {
        header: 'What is the difference between the duration of stay and the validity period for a Georgian visa?',
        content: `The validity period of a visa is generally longer than its duration of stay. The validity period specifies the start and end dates within which the visa can be used, and the visa becomes invalid after the last day of its validity. The duration of stay indicates the maximum number of days you are allowed to stay in Georgia during the visa's validity period.`
    },
    {
        header: 'Can Indian citizens obtain a visa for Georgia upon arrival at the airport?',
        content: 'No, currently, Georgia does not offer visas on arrival for Indian citizens. Indian citizens must either apply for an eVisa or go through the pre-application process at an embassy or consulate.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>