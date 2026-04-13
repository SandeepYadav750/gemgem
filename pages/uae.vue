<template>
    <div class="bg-[#3453f50a]">
        <DetailBottomLink />
        <DetailHeroBanner img="/images/detail/countryLogo/uae.svg" countryName="United Arab Emirates Visa" />
        <DetailSelectBox selectedCountry="United Arab Emirates" selectedCountryLink="uae" />
        <div class="custom-container my-4 lg:my-8">
            <div class=" text-xl md:text-2xl text-center text-[#031c4c] font-bold md:underline">Types of United Arab
                Emirates Visas for Indians</div>
            <div class="md:flex gap-2 mt-6">
                <div class="w-full md:w-8/12">
                    <div class="flex items-center justify-center flex-wrap">
                        <DetailCard visaType="30 Days Tourist Visa" traveller="" img="/images/detail/card/uae1.jpg"
                            processingTime="Upto 5 days" stayPeriod="30 days" validity="58 days" entry="Single"
                            fees="2,000" />
                        <DetailCard visaType="48 Hours Tourist Visa" traveller=""
                            img="/images/detail/card/uae2.jpg" processingTime="Upto 5 days" stayPeriod="2 days"
                            validity="30 days" entry="Single" fees="500" />
                        <DetailCard visaType="30 Days Family Tourist Visa" traveller="(Includes 2 Adults + 1 Child)"
                            img="/images/detail/card/uae3.jpg" processingTime="Upto 5 days" stayPeriod="30 days"
                            validity="58 days" entry="Single" fees="7,000" />
                        <DetailCard visaType="96 Hours Transit Visa" traveller=""
                            img="/images/detail/card/uae4.jpg" processingTime="Upto 5 days" stayPeriod="4 days"
                            validity="30 days" entry="Single" fees="700" />
                        <DetailCard visaType="14 Days Tourist Visa (Express)" traveller=""
                            img="/images/detail/card/uae5.jpg" processingTime="Upto 48 hours" stayPeriod="14 days"
                            validity="58 days" entry="Single" fees="2,500" />
                        <DetailCard visaType="14 Days Tourist Visa" traveller="" img="/images/detail/card/uae6.jpg"
                            processingTime="Upto 5 days" stayPeriod="14 days" validity="58 days" entry="Single"
                            fees="2,000" />
                        <DetailCard visaType="30 Days Tourist Visa (Express)" traveller=""
                            img="/images/detail/card/uae7.jpg" processingTime="Upto 48 hours" stayPeriod="14 days"
                            validity="58 days" entry="Single" fees="2,500" />
                        <DetailCard visaType="60 Days Tourist Visa" traveller="" img="/images/detail/card/uae8.jpg"
                            processingTime="Upto 5 days" stayPeriod="60 days" validity="58 days" entry="Single"
                            fees="5,000" />
                        <DetailCard visaType="30 Days Multiple Entry Tourist Visa" traveller=""
                            img="/images/detail/card/uae9.jpg" processingTime="Upto 5 days" stayPeriod="30 days"
                            validity="58 days" entry="Multiple" fees="6,500" />
                        <DetailCard visaType="60 Days Job Seeker Visa" traveller=""
                            img="/images/detail/card/uae10.jpg" processingTime="Upto 5 days" stayPeriod="60 days"
                            validity="58 days" entry="Single" fees="6,000" />
                    </div>
                </div>
                <div class="w-full md:w-4/12">
                    <div class="p-4 md:p-8 shadow-[0px_8px_48px_rgb(0_0_0_/_10%)] rounded-lg bg-white">
                        <DetailForm country="United Arab Emirates"
                            :visaOptions="['30 Days Tourist Visa', '48 Hours Tourist Visa', '30 Days Family Tourist Visa', '96 Hours Transit Visa', '14 Days Tourist Visa (Express)', '14 Days Tourist Visa', '30 Days Tourist Visa (Express)', '60 Days Tourist Visa', '30 Days Multiple Entry Tourist Visa', '60 Days Job Seeker Visa']" />
                    </div>
                </div>
            </div>
        </div>
        <DetailDocument />
        <DetailProcess :processDetails="processDetails" :productsTable="[
            { visa: '30 Days Tourist Visa', validity: '58 days', maximumStay: '30 Days', processingTime: 'Upto 5 days' },
            { visa: '48 Hours Tourist Visa', validity: '30 days', maximumStay: '2 Days', processingTime: 'Upto 5 days' },
            { visa: '30 Days Family Tourist Visa', validity: '58 days', maximumStay: '30 Days', processingTime: 'Upto 5 days' },
            { visa: '96 Hours Transit Visa', validity: '30 days', maximumStay: '4 Days', processingTime: 'Upto 5 days' },
            { visa: '14 Days Tourist Visa (Express)', validity: '58 days', maximumStay: '14 Days', processingTime: 'Upto 48 hours' },
            { visa: '14 Days Tourist Visa', validity: '58 days', maximumStay: '14 Days', processingTime: 'Upto 5 days' },
            { visa: '30 Days Tourist Visa (Express)', validity: '58 days', maximumStay: '14 Days', processingTime: 'Upto 48 hours' },
            { visa: '60 Days Tourist Visa', validity: '58 days', maximumStay: '60 Days', processingTime: 'Upto 5 days' },
            { visa: '30 Days Multiple Entry Tourist Visa', validity: '58 days', maximumStay: '30 Days', processingTime: 'Upto 5 days' },
            { visa: '60 Days Job Seeker Visa', validity: '58 days', maximumStay: '60 Days', processingTime: 'Upto 5 days' },
        ]" />
        <DetailDescription :visaDetails="visaDetails" />
        <CommonPoster img="/images/common/posterDetail.svg" />

        <DetailTestimonial />
        <FaqDesign :faqs="faqData" />
    </div>
</template>

<script setup>

const processDetails = {
    title: 'Visa processing takes Upto 5 Working Days',
    subTitle: 'Must have Documents for UAE Tourist Visa:',
    items: [
        'Under the new guidelines issued by the UAE government, passports that list only a single name will not be accepted for travel on any UAE aircraft, across all 7 Emirates.',
        'Additional documents will be required for travellers under 18 years of age who are travelling alone.',
        'Travellers must submit their airline tickets at least 72 hours before their journey, excluding weekends (Saturday and Sunday), to ensure their OK TO BOARD (OTB) is processed on time.',
        'The OK TO BOARD requirement applies specifically to applicants who have an Emigration Check Required Stamp on their passport.',
        'These individuals must secure OTB approval before their travel.',
    ],
};

const visaDetails = {
    title: 'United Arab Emirates Visa Price includes:',
    items: [
        'Consulate fees',
        'Medical insurance (Covers Coronavirus and everything else)',
        'Service charges',
        'All taxes'
    ],
    descriptions: [
        'Depending on the purpose of your planned visit and duration of trip, you can apply for 96 hours, 14 days, 30 days (short term) or 90 days (long term) United Arab Emirates Visa (Single & Multiple entry). We are one of the leading United Arab Emirates Visa Experts offering United Arab Emirates visa for Indians at the lowest prices and with minimum documentation. Apply for your United Arab Emirates Tourist Visa online from cities like Mumbai, Delhi, Pune, Bangalore, Kochi, Hyderabad, Chennai, Amritsar & many more.',
    ],
    imageSrc: '/images/detail/visaOffice.svg'
};

const faqData = ref([
    {
        header: 'What documents are required for UAE visa processing?',
        content: 'You need to upload coloured copies of both the front and back of your passport, along with a photograph with a white background.'
    },
    {
        header: 'Can I apply for a visa without having booked my flight tickets?',
        content: 'Yes, you can apply for a visa without having booked your flight tickets. However, flight tickets will be required before departure to determine if an Okay to Board (OTB) is necessary. If OTB is needed, it will be processed at no additional cost, except for Oman Air, which must be handled by the ticketing agent.'
    },
    {
        header: 'Do I need to submit my original passport to obtain a UAE visa?',
        content: 'No, you do not need to submit your original passport. Only soft copies of the required documents need to be uploaded for visa processing.'
    },
    {
        header: 'Is there a specific format for uploading documents for the visa?',
        content: 'Yes, documents should be uploaded in PDF, JPEG, JPG, or PNG formats. Scanned copies are preferred for faster processing.'
    },
    {
        header: 'Does the photograph for the visa need to be in a specific format?',
        content: 'Yes, the photograph must be uploaded with a white background to avoid delays in the visa process.'
    },
    {
        header: 'How long does it take to process a UAE visa?',
        content: 'It usually takes 2-3 working days to process a UAE visa after submission to the embassy. Note that visas are not processed on Fridays and Saturdays.'
    },
    // Add more FAQ objects as needed
]);

</script>

<style scoped></style>