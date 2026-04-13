<template>
  <div class="">
    <CommonTopBanner />
    <CountriesName />
    <DestinationTop />
    <!-- <DestinationTrial /> -->
    <CommonServe />
    <CommonPoster img="/images/common/poster.svg" />
    <CommonExperience />
    <OffersSpecial />

    <WhyChooseUs />
    <FaqDesign :faqs="faqData" />
  </div>
</template>

<script setup lang="ts">

const faqData = ref([
  {
    header: 'What is ExploreZap?',
    content: 'ExploreZap is a comprehensive travel platform offering a wide range of services, including visa assistance for various countries. Our goal is to make the visa application process smooth and hassle-free for travelers.'
  },
  {
    header: 'What documents are required for a visa application?',
    content: `The required documents vary depending on the destination country and type of visa. Generally, you will need:
        A valid passport, 
        Passport-sized photographs, 
        Travel itinerary, 
        Proof of accommodation, 
        Financial statements, 
        Invitation letter (if applicable), 
        Check the specific requirements for your destination on our website.`
  },
  {
    header: 'What services does ExploreZap offer?',
    content: 'ExploreZap provides a comprehensive range of travel services including visa processing, tour packages, flight booking, and hotel booking.'
  },
  {
    header: 'What types of tour packages are available on ExploreZap?',
    content: 'We offer a variety of tour packages including adventure tours, family vacations, honeymoon packages, cultural tours, and custom-made itineraries to suit your preferences.'
  },
  {
    header: 'Can I customize my tour package?',
    content: 'Yes, you can customize your tour package. Contact our travel experts to tailor the itinerary according to your interests and needs.'
  },
  {
    header: 'What types of visas can ExploreZap help with?',
    content: 'ExploreZap assists with tourist visas, business visas, student visas, and work visas for various countries.'
  },
  {
    header: 'How long does the visa processing take?',
    content: 'Processing times vary depending on the country and type of visa. Typically, it can take anywhere from a few days to several weeks. We recommend applying well in advance of your planned travel date.'
  },
  {
    header: 'How do I book a hotel on ExploreZap?',
    content: 'The total cost displayed during the booking process includes all applicable taxes and fees. However, some hotels may charge additional fees for services such as room service, spa, or local taxes upon check-out.'
  },
  {
    header: ' How can I book a flight on ExploreZap?',
    content: 'You can book flights through our website by entering your travel details in the flight search section and selecting your preferred flight options.'
  },
  // Add more FAQ objects as needed
]);

</script>