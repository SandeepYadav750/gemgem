<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/china.svg" countryName="China Visa" />
        <DetailSelectBox selectedCountry="China" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of China Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="Tourist Visa" traveller="" img="/images/detail/card/china1.jpg"
                            processingTime="Upto 4-6 days" stayPeriod="30 days" validity="90 days" entry="Single"
                            fees="10,000" />
                        <DetailCard visaType="Business Visa" traveller="" img="/images/detail/card/china2.jpg"
                            processingTime="Upto 4-6 days" stayPeriod="90 days" validity="90 days" entry="Single"
                            fees="10,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="China" :visaOptions="['Tourist Visa', 'Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Tourist Visa ', validity: '30 days', maximumStay: '30 days', processingTime: 'Upto 4-6 days' },
            { visa: 'Business Visa ', validity: '90 days', maximumStay: '30 days', processingTime: 'Upto 4-6 days' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 4-6 Days',
    subTitle: 'Must have Documents for China Tourist Visa:',
};

const visaDetails = {
    title: 'China Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) China Visa (Single & Multiple entry). We are one of the leading China Visa Experts offering China visa for Indians at the lowest prices and with minimum documentation. Apply for your China Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'What is a China visa for Indians?',
        content: 'A China visa for Indians signifies that the Chinese visa officials have vetted and approved the applicant to enter China for specific purposes.'
    },
    {
        header: 'What is the validity of a China visa?',
        content: 'The validity of your China visa depends on the type of visa you apply for, the purpose of your visit, and the number of entries you need. While you can state your requirements on the online application form, the final decision rests with the visa authorities.'
    },
    {
        header: 'How many types of China visas are available for Indians?',
        content: `China visas for Indians are broadly classified as single-entry or multiple-entry visas. Depending on your visit's purpose, there are further categories of visas.`
    },
    {
        header: 'How far in advance should I apply for a China visa?',
        content: 'It is advisable to apply for a China visa one month before your planned trip. However, you should not apply more than three months in advance.'
    },
    {
        header: 'What should I do if there are mistakes on my visa?',
        content: 'If you notice any errors on your visa, immediately contact the visa application center where you submitted your application and follow their guidance.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>