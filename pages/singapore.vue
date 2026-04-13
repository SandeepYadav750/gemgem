<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/singapore.svg" countryName="Singapore Visa" />
        <DetailSelectBox selectedCountry="Singapore" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Singapore
                Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist Visa" traveller="" img="/images/detail/card/singapore1.jpg"
                            processingTime="3-5 working days" stayPeriod="Upto 30 days" validity="Upto 2 Year"
                            entry="Single/Multiple" fees="1,500" />
                        <DetailCard visaType="Business Visa" traveller="" img="/images/detail/card/singapore2.jpg"
                            processingTime="3-5 working days" stayPeriod="Upto 30 days" validity="Upto 2 Year"
                            entry="Single/Multiple" fees="1,500" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Singapore" :visaOptions="['Tourist Visa', 'Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist Visa ', validity: 'Upto 2 Year', maximumStay: 'Upto 30 days', processingTime: '3-5 working days' },
            { visa: 'Business Visa ', validity: 'Upto 2 Year', maximumStay: 'Upto 30 days', processingTime: '3-5 working days' }
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 3-5 Working Days',
    subTitle: 'Must have Documents for Singapore Tourist Visa:',
    items: [
        'After your booking is confirmed, our operations team will reach out to you based on the application date noted in ExploreZap.',
        'Please note that we are currently not accepting applications for passports issued from Punjab & Chandigarh.',
        'ExploreZAp does not guarantee visa approval.',
        'According to the regulations of the Singapore consulate, the original passport is required for processing.',
        'ExploreZap will cover one-way courier charges.',
        'In addition to the original passport, there are other documents that you will need to courier to us.',
    ],
};

const visaDetails = {
    title: 'Singapore Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Singapore Visa (Single & Multiple entry). We are one of the leading Singapore Visa Experts offering Singapore visa for Indians at the lowest prices and with minimum documentation. Apply for your Singapore Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'What documents are required for visa processing?',
        content: 'Initially, you will need to upload the front page of your passport for booking. For visa processing, we require your original passport along with other documents, which our agent will specify after your booking is complete.'
    },
    {
        header: 'Can I apply for a visa without having booked my flight tickets?',
        content: 'Yes, you can apply for a visa without having booked your flight tickets. However, you will need to present return flight tickets at immigration.'
    },
    {
        header: 'Do I need to provide my original passport to obtain a Singapore visa?',
        content: 'Yes, your original passport is required to process your application.'
    },
    {
        header: 'Will I need any additional documents for visa processing?',
        content: 'Additional documents are occasionally required depending on specific conditions mentioned in the document list. If needed, our agent will inform you after your booking.'
    },
    {
        header: 'In what format should documents be uploaded?',
        content: 'Documents should be uploaded in JPEG, JPG, or PNG formats.'
    },
    {
        header: 'Is there a specific format required for uploading photographs?',
        content: 'Yes, ensure that the photograph has a white background to avoid delays. The photograph should measure 3.5 cm x 4.5 cm.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>