<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/uk.svg" countryName="London(UK) Visa" />
        <DetailSelectBox selectedCountry="London(UK)" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of UK Visas for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="10 Years Long Term Visa" traveller=""
                            img="/images/detail/card/uk1.jpg" processingTime="10-15 days" stayPeriod="6 months"
                            validity="N/A" entry="Multiple" fees="20,000" />
                        <DetailCard visaType="5 Years Long Term Visa" traveller=""
                            img="/images/detail/card/uk2.jpg" processingTime="10-15 days" stayPeriod="6 months"
                            validity="N/A" entry="Multiple" fees="15,000" />
                        <DetailCard visaType="6 Months Short Term Visa" traveller=""
                            img="/images/detail/card/uk3.jpg" processingTime="10-15 days" stayPeriod="6 months"
                            validity="N/A" entry="Multiple" fees="10,000" />
                        <DetailCard visaType="2 Years Long Term Visa" traveller=""
                            img="/images/detail/card/uk4.jpg" processingTime="10-15 days" stayPeriod="6 months"
                            validity="N/A" entry="Multiple" fees="11,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="UK"
                            :visaOptions="['10 Years Long Term Visa', '5 Years Long Term Visa', '6 Months Short Term Visa', '2 Years Long Term Visa',]" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: '10 Years Long Term Visa', validity: 'N/A', maximumStay: '6 months', processingTime: '10-15 days' },
            { visa: '5 Years Long Term Visa', validity: 'N/A', maximumStay: '6 months', processingTime: '10-15 days' },
            { visa: '6 Months Short Term Visa', validity: 'N/A', maximumStay: '6 months', processingTime: '10-15 days' },
            { visa: '2 Years Long Term Visa', validity: 'N/A', maximumStay: '6 months', processingTime: '10-15 days' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 10-15 days',
    subTitle: 'Must have Documents for UK Tourist Visa:',
};

const visaDetails = {
    title: 'UK Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) UK Visa (Single & Multiple entry). We are one of the leading UK Visa Experts offering UK visa for Indians at the lowest prices and with minimum documentation. Apply for your UK Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Can I obtain a 5-year UK visa from India?',
        content: 'Yes, Indian passport holders can apply for a 5-year UK visa through ExploreZap. Ensure your passport remains valid for six months after returning to India and check that the data pages have no discrepancies.'
    },
    {
        header: 'Do I need to bring my original documents to the US visa interview?',
        content: `It's advisable to apply for your UK visa 1-2 months before your planned travel date. Applications can be completed online or offline.`
    },
    {
        header: 'Is a booked flight ticket required to apply for a UK visa?',
        content: 'No, except for a transit visa, a booked flight ticket is not mandatory. However, you should submit a detailed travel itinerary including your planned dates of entry and exit from the UK, along with proof of booked accommodation.'
    },
    {
        header: 'Why might a UK visa application be denied?',
        content: 'Common reasons include applying for the wrong type of visa, incomplete or missing documents, submission of fraudulent documents, insufficient proof of financial means, or a criminal history. Ensure you follow application guidelines carefully and verify all documents are accurate and complete.'
    },
    {
        header: 'What proof is needed for the source of funds?',
        content: `Present a single bank statement from the last six months with the bank's seal to verify its authenticity.`,
    }
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>