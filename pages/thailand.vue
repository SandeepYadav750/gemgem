<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/thailand.svg" countryName="Thailand Visa" />
        <DetailSelectBox selectedCountry="Thailand" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Thailand Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Thailand eVisa (Express)" traveller=""
                            img="/images/detail/card/thailand1.jpg" processingTime="N/A" stayPeriod="N/A"
                            validity="N/A" entry="N/A" fees="6,000" />
                        <DetailCard visaType="Thailand eVisa (Popular)" traveller=""
                            img="/images/detail/card/thailand2.jpg" processingTime="N/A" stayPeriod="N/A"
                            validity="N/A" entry="N/A" fees="1,500" />
                        <DetailCard visaType="Thailand Tourist Visa (Stamp Visa)" traveller=""
                            img="/images/detail/card/thailand3.jpg" processingTime="N/A" stayPeriod="N/A"
                            validity="N/A" entry="N/A" fees="1,000" />
                        <DetailCard visaType="Thailand Business Visa (Stamp Visa)" traveller=""
                            img="/images/detail/card/thailand4.jpg" processingTime="N/A" stayPeriod="N/A"
                            validity="N/A" entry="N/A" fees="2,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Thailand"
                            :visaOptions="['Thailand eVisa (Express)', 'Thailand eVisa (Popular)', 'Thailand Tourist Visa (Stamp Visa)', 'Thailand Business Visa (Stamp Visa)']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Thailand eVisa (Express)', validity: 'N/A', maximumStay: 'N/A', processingTime: 'N/A' },
            { visa: 'Thailand eVisa (Popular)', validity: 'N/A', maximumStay: 'N/A', processingTime: 'N/A' },
            { visa: 'Thailand Tourist Visa (Stamp Visa)', validity: 'N/A', maximumStay: 'N/A', processingTime: 'N/A' },
            { visa: 'Thailand Business Visa (Stamp Visa)', validity: 'N/A', maximumStay: 'N/A', processingTime: 'N/A' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 5-7 Working Days',
    subTitle: 'Must have Documents for Thailand Tourist Visa:',
    items: [
        'ExploreZao does not guarantee visa approval, as the decision rests solely with the embassy.',
        'After your booking is confirmed, our visa experts will reach out to you to inform you about the documents required for verification.',
    ],
};

const visaDetails = {
    title: 'Thailand Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Thailand Visa (Single & Multiple entry). We are one of the leading Thailand Visa Experts offering Thailand visa for Indians at the lowest prices and with minimum documentation. Apply for your Thailand Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Can I apply for a visa without having booked my flight tickets?',
        content: 'Flight tickets are typically required for visa processing. However, you must have return flight tickets when you go through immigration.'
    },
    {
        header: 'Will I need any additional documents for the visa processing?',
        content: 'Additional documents are rarely required. If needed, our agents will contact you to explain precisely what additional information is necessary.'
    },
    {
        header: 'Is there a specific format for uploading documents?',
        content: 'Yes, documents must be uploaded in either PNG, JPG, or PDF format.'
    },
    {
        header: 'How long does it take to process a visa?',
        content: 'The visa approval process generally takes 7 working days after the application is submitted to the embassy. However, processing may be delayed if the Immigration Center requests additional documents.'
    },
    {
        header: 'How will I receive my visa?',
        content: 'Once your visa is approved, you can download the visa copy directly from the ExploreZap website.'
    },
    {
        header: 'Why does ExploreZap submit visa applications 30 days before the travel date?',
        content: 'The Thailand Embassy processes visas for departures within 30 days from the application date. You can apply at any time, but to ensure your visa is valid at the time of your travel, we submit applications 30 days before your departure.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>