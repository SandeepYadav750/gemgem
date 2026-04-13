<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/uae.svg" countryName="Dubai Visa" />
        <DetailSelectBox selectedCountry="Dubai" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of Dubai Visas
                for
                Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="48 Hours Transit Visa + Insurance" traveller=""
                            img="/images/detail/card/card1.svg" processingTime="Upto 5 days" stayPeriod="2 days"
                            validity="30 days" entry="Single" fees="5,499" />
                        <DetailCard visaType="30 days Tourist Visa + Insurance" traveller=""
                            img="/images/detail/card/card2.svg" processingTime="Upto 5 days" stayPeriod="30 days"
                            validity="58 days" entry="Single" fees="5,999" />
                        <DetailCard visaType="30 days Family Tourist Visa + Insurance"
                            traveller="(Includes 2 Adults + 1 Child)" img="/images/detail/card/card3.svg"
                            processingTime="Upto 5 days" stayPeriod="30 days" validity="30 days" entry="Single"
                            fees="1,799" />
                        <DetailCard visaType="96 Hours Transit Visa + Insurance" traveller=""
                            img="/images/detail/card/card4.svg" processingTime="Upto 5 days" stayPeriod="4 days"
                            validity="30 days" entry="Single" fees="15,499" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="Dubai" :visaOptions="['Tourist Visa', 'Business Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: 'Single Entry', validity: '60 days', maximumStay: '30 Days', processingTime: '4-5 days' }
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes 4-5 Working Days',
    subTitle: 'Must have Documents for Dubai Tourist Visa:',
    items: [
        'Under the new guidelines issued by the UAE government, passports that list only a single name will not be accepted for travel on any UAE aircraft, across all 7 Emirates.',
        'Additional documents will be required for travellers under 18 years of age who are travelling alone.',
        'Travellers must submit their airline tickets at least 72 hours before their journey, excluding weekends (Saturday and Sunday), to ensure their OK TO BOARD (OTB) is processed on time.',
        'The OK TO BOARD requirement applies specifically to applicants who have an Emigration Check Required Stamp on their passport.',
        'These individuals must secure OTB approval before their travel.',
    ],
};

const visaDetails = {
    title: 'Dubai Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) Dubai Visa (Single & Multiple entry). We are one of the leading Dubai Visa Experts offering Dubai visa for Indians at the lowest prices and with minimum documentation. Apply for your Dubai Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'What is a Transit Visa?',
        content: 'A Transit Visa is used by travelers who are passing through the country and not staying for an extended period. It’s typically valid for a short duration.'
    },
    {
        header: 'What do I need to apply for a Dubai Visa?',
        content: 'To apply for a Dubai Visa, you need valid documentation such as a passport, proof of residency, and potentially additional paperwork depending on the visa type.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>