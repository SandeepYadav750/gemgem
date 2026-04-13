<template>
    <div class="bg-[#f2f2f2]">
        <div class="mx-auto px-2.5 md:w-9/12 py-4 md:py-14">
            <main>
                <h1 class="font-semibold mb-5 text-3xl md:text-4xl lg:text-6xl drop-shadow-2xl inline-block">
                    Refund And Cancellation
                    <Divider type="dotted" class=" h-1 bg-[#192e6a]" />
                </h1>
                <Card class="my-5 md:mt-10">
                    <template #content>
                        <StaticBaseContent title="Refund Policy">
                            <template #default>
                                <p>RechargeZap.in reserves the right to charge convenience fees for certain or all
                                    recharges, as well as transaction fees based on certain completed transactions using
                                    the services. RechargeZap.in further reserves the right to alter any or all fees
                                    from time to time, without notice. The User shall be completely responsible for all
                                    charges, fees, duties, taxes, and assessments arising out of the use of the
                                    services.</p>
                                <p>In the rare cases if the recharge is not successful for any reason whatsoever, the
                                    debited amount will be automatically refunded to the RechargeZap.in E-Wallet of the
                                    user. RechargeZap processes all refunds automatically without any human
                                    intervention. The refunds will be credited to your E-Wallet at RechargeZap.in. You
                                    can login to your RechargeZap account through your email ID used during the payment
                                    and OTP. You can use your refunded amount to make a new recharge.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Who will get a refund?" class="mt-6">
                            <template #default>
                                <p>RechargeZap will process a refund if the payment was successful and the user did not
                                    receive the recharge, in such cases RechargeZap will refund the money back to the
                                    user’s RechargeZap E-Wallet. The user can use the amount to make a new recharge.</p>
                                <p>Note: RechargeZap will not be responsible for wrong recharges due to any incorrect
                                    information provided by the user. In all such cases no refund will be provided to
                                    the user.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Not received a refund?" class="mt-6">
                            <template #default>
                                <p>In many rare cases if you have not received the recharge and the refund has also not
                                    been provided to your E-Wallet, you can request for a refund by contacting our
                                    customer support at care@rechargezap.in.</p>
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
    title: 'Refund Policy | RechargeZap',
    meta: [
        {
            name: 'description',
            content: 'Explore the refund policy of RechargeZap. Find out how we handle refunds, returns, and cancellations to ensure a smooth and transparent process for our users.'
        }
    ]
});

</script>
