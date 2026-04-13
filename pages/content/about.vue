<template>
    <div class="bg-[#f2f2f2]">
        <div class="mx-auto px-2.5 md:w-9/12 py-4 md:py-14">
            <main>
                <h1
                    class="font-semibold mb-5 text-3xl md:text-4xl lg:text-6xl drop-shadow-2xl inline-block text-center">
                    About Us
                    <Divider type="dotted" class=" h-1 bg-[#192e6a]" />
                </h1>
                <Card class="my-5 md:mt-10">
                    <template #content>
                        <StaticBaseContent title="About Us">
                            <template #default>
                                RechargeZap is one of India's first multi mobile operator, instant pre-paid recharge
                                portal. RechargeZap provides recharge service for all major prepaid mobile service
                                providers in India. We aim at empowering our users by providing quick and convenient
                                prepaid mobile recharge as well as DTH recharge. RechargeZap is completely reliable in
                                terms of services and security. We at RechargeZap believe that customer satisfaction
                                should be the primary objective of any successful company.
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Office Address" class="mt-6">
                            <template #default>
                                <ul>
                                    <li>RechargeZap</li>
                                    <li>Orion Techno Age OPC Pvt Ltd</li>
                                    <li>H213, Sector 63,</li>
                                    <li>Noida, UP - 201301</li>
                                    <li>Email: care@rechargezap.in</li>
                                </ul>
                            </template>
                        </StaticBaseContent>
                    </template>
                </Card>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">

useHead({
    title: 'About Us | RechargeZap',
    meta: [
        {
            name: 'description',
            content: 'Learn more about RechargeZap, your trusted platform for easy and secure online recharges and bill payments.'
        }
    ]
});

</script>
