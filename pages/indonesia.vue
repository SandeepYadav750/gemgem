<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/indonesia.svg" countryName="Indonesia Visa" />
        <DetailSelectBox selectedCountry="Indonesia" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Indonesia
                Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist Visa" traveller="" img="/images/detail/card/indonesia1.jpg"
                            processingTime="N/A" stayPeriod="30 days" validity="N/A" entry="Single" fees="2,000" />
                        <DetailCard visaType="Business Visa" traveller="" img="/images/detail/card/indonesia2.jpg"
                            processingTime="N/A" stayPeriod="30 days" validity="N/A" entry="Single" fees="2,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Indonesia" :visaOptions="['Tourist Visa', 'Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist Visa', validity: 'N/A', maximumStay: '30 Days', processingTime: 'N/A' },
            { visa: 'Business Visa', validity: 'N/A', maximumStay: '30 Days', processingTime: 'N/A' }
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
    subTitle: 'Must have Documents for Indonesia Tourist Visa:',
    items: [
        'After we receive your booking, a Visa Consultant will contact you if additional documentation is needed.',
        'Once your visa is approved, it will be sent to you via email.',
    ],
};

const visaDetails = {
    title: 'Indonesia Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Indonesia Visa (Single & Multiple entry). We are one of the leading Indonesia Visa Experts offering Indonesia visa for Indians at the lowest prices and with minimum documentation. Apply for your Indonesia Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Do Indian citizens need a visa for Indonesia?',
        content: 'Yes, Indian citizens can opt for a visa on arrival at the airport or apply for an e-VOA (Electronic Visa on Arrival) before traveling to avoid waiting in lines.'
    },
    {
        header: 'Is there a visa on arrival available for Indian passport holders in Indonesia?',
        content: 'Yes, Indian passport holders are eligible for a visa on arrival in Indonesia. This visa is valid for 30 days and can be extended once for an additional 30 days.'
    },
    {
        header: 'Is Indian currency accepted in Bali?',
        content: 'No, the Indonesian Rupiah is the official and most widely accepted currency in Bali. You will need to exchange Indian Rupees into Rupiah before your trip.'
    },
    {
        header: 'Is a visa required for Indian passport holders travelling to Bali for short stays?',
        content: 'Indian passport holders do not need a visa for stays of less than 30 days in Bali. However, fees for visa extensions and visa agent services may apply if you decide to extend your stay.'
    },
    {
        header: 'What is the validity of the e-VOA?',
        content: 'The e-VOA is valid for 90 days from the date of issue and allows for a stay of up to 30 days.'
    },
    {
        header: 'What documents are required to apply for the visa?',
        content: 'You will need a copy of the front page of your passport and a photograph with a white background.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>