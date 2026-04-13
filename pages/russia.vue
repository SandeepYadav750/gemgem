<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/russia.svg" countryName="Russia Visa" />
        <DetailSelectBox selectedCountry="Russia" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Russia Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist Visa" traveller="" img="/images/detail/card/russia1.jpg"
                            processingTime="Upto 10-12 days" stayPeriod="30 days" validity="As per Embassy"
                            entry="Single" fees="2,000" />
                        <DetailCard visaType="Business Visa" traveller="" img="/images/detail/card/russia2.jpg"
                            processingTime="Upto 10-12 days" stayPeriod="30 days" validity="As per Embassy"
                            entry="Single" fees="2,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Russia" :visaOptions="['Tourist Visa', 'Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist Visa', validity: 'As per Embassy', maximumStay: '30 days', processingTime: 'Upto 10-12 days' },
            { visa: 'Business Visa', validity: 'As per Embassy', maximumStay: '30 days', processingTime: 'Upto 10-12 days' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes Upto 10-12 Days',
    subTitle: 'Must have Documents for Russia Tourist Visa:',
};

const visaDetails = {
    title: 'Russia Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Russia Visa (Single & Multiple entry). We are one of the leading Russia Visa Experts offering Russia visa for Indians at the lowest prices and with minimum documentation. Apply for your Russia Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Do I need a transit visa for Russia?',
        content: 'A transit visa is required if you plan to stay in Russia for more than 24 hours during a layover.'
    },
    {
        header: 'Can I visit Russia with a Schengen Visa?',
        content: 'No, you cannot visit Russia with a Schengen visa as Russia is not a member of the Schengen Area.'
    },
    {
        header: 'Is Russia visa-free for Indian nationals?',
        content: 'No, Indian nationals must obtain a visa prior to visiting Russia.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>