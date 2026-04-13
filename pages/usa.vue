<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/usa.svg" countryName="USA Visa" />
        <DetailSelectBox selectedCountry="USA" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of USA Visas for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="10 Years US Tourist Visa (B2)" traveller=""
                            img="/images/detail/card/usa1.jpg" processingTime="3-4 days after interview"
                            validity="Upto 10 years" stayPeriod="Upto 6 Months" entry="Single" fees="10,000" />
                        <DetailCard visaType="10 Years US Business Visa (B1)" traveller=""
                            img="/images/detail/card/usa2.jpg" processingTime="3-4 days after interview"
                            validity="Upto 10 years" stayPeriod="Upto 6 Months" entry="Multiple" fees="10,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="USA"
                            :visaOptions="['10 Years US Tourist Visa (B2)', '10 Years US Business Visa (B1)']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: '10 Years US Tourist Visa (B2)', validity: 'Upto 10 years', maximumStay: 'Upto 6 Months', processingTime: '3-4 days after interview' },
            { visa: '10 Years US Business Visa (B1)', validity: 'Upto 10 years', maximumStay: 'Upto 6 Months', processingTime: '3-4 days after interview' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 3-4 Days',
    subTitle: 'Must have Documents for USA Tourist Visa:',
};

const visaDetails = {
    title: 'USA Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) USA Visa (Single & Multiple entry). We are one of the leading USA Visa Experts offering USA visa for Indians at the lowest prices and with minimum documentation. Apply for your USA Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'Is the US visa application process open now in India?',
        content: 'Yes, as of 2024, the U.S. Embassy and Consulates in India are accepting appointments for all types of visa applications. However, appointment slots are limited due to high demand. It is advisable to apply well in advance of your intended travel date.'
    },
    {
        header: 'Do I need to bring my original documents to the US visa interview?',
        content: 'Yes, it is highly recommended to bring all original documents to your US visa interview. Having your original documents readily available will help avoid any issues if you are asked to present them during the interview process.'
    },
    {
        header: 'Is it difficult to obtain a U.S. visa?',
        content: 'No, obtaining a U.S. visa is not particularly difficult, especially with the introduction of the sticker visa. This visa contains all your pertinent information and is affixed to your passport by the consulate or embassy.'
    },
    {
        header: 'Can I obtain a U.S. visa that is valid for 10 years?',
        content: 'Yes, you can obtain a B-1 or B-2 visa that is valid for up to 10 years. While this visa allows multiple entries over its validity period, each stay in the United States is generally limited to a maximum of 180 days.'
    },
    {
        header: 'What should I do if my visa is stolen?',
        content: 'If your visa is stolen, you should immediately report the theft to the Indian Police and obtain a police report. Additionally, you should provide details such as your name, email address, and a photocopy of the lost U.S. visa to the Fraud Prevention Unit to help prevent misuse.'
    },
    {
        header: 'Can I reschedule my interview appointment for a U.S. visa?',
        content: 'Yes, you are allowed to reschedule your U.S. visa interview appointment.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>