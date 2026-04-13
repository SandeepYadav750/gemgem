<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/australia.svg" countryName="Australia Visa" />
        <DetailSelectBox selectedCountry="Australia" />
        <div class="custom-container my-4 lg:my-8">
            <div class="text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Australia Visas for Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="90 Days Tourist Visa" traveller=""
                            img="/images/detail/card/australia1.jpg" processingTime="20-25 days"
                            stayPeriod="Upto 90 days" validity="Upto 1 Year" entry="Single/Multiple" fees="8,000" />
                        <DetailCard visaType="90 Days Business Visa" traveller=""
                            img="/images/detail/card/australia2.jpg" processingTime="20-25 days"
                            stayPeriod="Upto 90 days" validity="Upto 1 Year" entry="Single/Multiple" fees="8,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Australia"
                            :visaOptions="['90 Days Tourist Visa', '90 Days Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: '90 Days Tourist Visa', validity: 'Upto 1 Year', maximumStay: 'Upto 90 Days', processingTime: '20-25 working days' },
            { visa: '90 Days Business Visa', validity: 'Upto 1 Year', maximumStay: 'Upto 90 Days', processingTime: '20-25 working days' }
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

// const visaOptions = ref(['90 Days Tourist Visa', '90 Days Business Visa' ]);

const processDetails = {
    title: 'Visa processing takes 20-25 Working Days',
    subTitle: 'Must have Documents for Australia Tourist Visa:',
    items: [
        'Apply for your visa with confidence.',
        'Once your booking is confirmed, our visa experts will reach out to discuss the documents needed for verification based on your visa application date.',
        'Ensure your passport remains valid for at least 6 months beyond your return date.',
        'Be aware that the embassy may adjust processing times without prior notice, and visa decisions may vary due to factors at the embassy’s discretion.',
        'ExploreZap does not guarantee visa approval as all decisions are solely at the discretion of the embassy.',
    ],
};

const visaDetails = {
    title: 'Australia Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Australia Visa (Single & Multiple entry). We are one of the leading Australia Visa Experts offering Australia visa for Indians at the lowest prices and with minimum documentation. Apply for your Australia Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Do Indian citizens need a visa to enter Australia?',
        content: 'Yes, all Indian citizens require a visa to enter Australia, as do all non-Australian citizens. The Department of Home Affairs advises that you submit your visa application well in advance of your planned travel date and make travel arrangements only after receiving your visa.'
    },
    {
        header: 'Can Indian passport holders apply for an Australian visa online?',
        content: 'Yes, in Australia, anyone, regardless of passport origin, can apply online for a Visitor visa extension. This includes Indian passport holders who are already in Australia and wish to extend their stay.'
    },
    {
        header: 'How much bank balance is needed for an Australian tourist visa?',
        content: 'When applying for a visitor visa to Australia, you should have at least AUD$1,000 to AUD$1,500 if planning to stay for one month.'
    },
    {
        header: 'What is the processing time for an Australian tourist visa?',
        content: 'The processing time for a subclass 600 Visitor visa (Tourist stream) can range from 48 hours to over 33 days, depending on various factors, including peak processing periods and the provision of a fully completed application form along with all necessary supporting documents.'
    },
    {
        header: 'Is a return ticket required when arriving in Australia on a visitor visa?',
        content: 'There is no mandatory requirement for visitors to have a return ticket upon arrival in Australia. However, border officials must be convinced that visitors, working holidaymakers, and temporary residents intend to and have the means to leave Australia before their visa expires.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>