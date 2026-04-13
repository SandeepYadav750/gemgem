<template>
    <div class="bg-[#f2f2f2]">
        <div class="mx-auto px-2.5 md:w-9/12 py-4 md:py-14">
            <main>
                <h1 class="font-semibold mb-5 text-3xl md:text-4xl lg:text-6xl drop-shadow-2xl inline-block">
                    Privacy Policy
                    <Divider type="dotted" class=" h-1 bg-[#192e6a]" />
                </h1>
                <Card class="my-5 md:mt-10">
                    <template #content>
                        <StaticBaseContent title="Privacy Policy">
                            <template #default>
                                <p>This Privacy Policy provides you with details about the manner in which your data is
                                    collected, stored & used by us. You are advised to read this Privacy Policy
                                    carefully. By visiting RechargeZap website/application you expressly give us consent
                                    to use & disclose your personal information in accordance with this Privacy Policy.
                                    If you do not agree to the terms of the policy, please do not use or access
                                    RechargeZap website, WAP site or mobile applications.</p>
                                <p>Note : Our privacy policy may change at any time without prior notification. To make
                                    sure that you are aware of any changes, kindly review the policy periodically. This
                                    Privacy Policy shall apply uniformly to RechargeZap desktop website, RechargeZap
                                    mobile WAP site & RechargeZap mobile applications</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="General" class="mt-6">
                            <template #default>
                                <p>We will not sell, share or rent your personal information to any 3rd party or use
                                    your email address/mobile number for unsolicited emails and/or SMS. Any emails
                                    and/or SMS sent by RechargeZap will only be in connection with the provision of
                                    agreed services & products and this Privacy Policy.</p>
                                <p>Periodically, we may reveal general statistical information about RechargeZap & its
                                    users, such as number of visitors, number and type of goods and services purchased,
                                    etc.We reserve the right to communicate your personal information to any third party
                                    that makes a legally-compliant request for its disclosure.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Personal Information" class="mt-6">
                            <template #default>
                                <p>Personal Information means and includes all information that can be linked to a
                                    specific individual or to identify any individual, such as name, address, mailing
                                    address, telephone number, email ID, credit card number, cardholder name, card
                                    expiration date, information about your mobile phone, DTH service, data card,
                                    electricity connection, Smart Tags and any details that may have been voluntarily
                                    provided by the user in connection with availing any of the services on RechargeZap.
                                </p>
                                <p>When you browse through RechargeZap, we may collect information regarding the domain
                                    and host from which you access the internet, the Internet Protocol <b>[IP]</b>
                                    address of the computer or Internet service provider <b>[ISP]</b> you are using, and
                                    anonymous site statistical data.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Use of Personal Information" class="mt-6">
                            <template #default>
                                <p>We use personal information to provide you with services & products you explicitly
                                    requested for, to resolve disputes, troubleshoot concerns, help promote safe
                                    services, collect money, measure consumer interest in our services, inform you about
                                    offers, products, services, updates, customize your experience, detect & protect us
                                    against error, fraud and other criminal activity, enforce our terms and conditions,
                                    etc.</p>
                                <p>We also use your contact information to send you offers based on your previous orders
                                    and interests.We may occasionally ask you to complete optional online surveys. These
                                    surveys may ask you for contact information and demographic information (like zip
                                    code, age, gender, etc.). We use this data to customize your experience at
                                    RechargeZap, providing you with content that we think you might be interested in and
                                    to display content according to your preferences.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Log Data" class="mt-6">
                            <template #default>
                                <p>We want to inform you that whenever you use our Service, in a case of an error in the
                                    app we collect data and information (through third party products) on your phone
                                    called Log Data. This Log Data may include information such as your device Internet
                                    Protocol <b>(“IP”)</b> address, device name, operating system version, the
                                    configuration of the app when utilizing our Service, the time and date of your use
                                    of the Service, and other statistics.we dont save or upload any contact data on
                                    server.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Cookies" class="mt-6">
                            <template #default>
                                <p>A "cookie" is a small piece of information stored by a web server on a web browser so
                                    it can be later read back from that browser. RechargeZap uses cookie and tracking
                                    technology depending on the features offered. No personal information will be
                                    collected via cookies and other tracking technology; however, if you previously
                                    provided personally identifiable information, cookies may be tied to such
                                    information. Aggregate cookie and tracking information may be shared with third
                                    parties.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Links to Other Sites" class="mt-6">
                            <template #default>
                                <p>Our site links to other websites that may collect personally identifiable information
                                    about you. RechargeZap is not responsible for the privacy practices or the content
                                    of those linked websites.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Security" class="mt-6">
                            <template #default>
                                <p>RechargeZap has stringent security measures in place to protect the loss, misuse, and
                                    alteration of the information under our control. Whenever you change or access your
                                    account information, we offer the use of a secure server. Once your information is
                                    in our possession we adhere to strict security guidelines, protecting it against
                                    unauthorized access.</p>
                            </template>
                        </StaticBaseContent>
                        <StaticBaseContent title="Consent" class="mt-6">
                            <template #default>
                                <p>By using RechargeZap and/or by providing your information, you consent to the
                                    collection and use of the information you disclose on RechargeZap in accordance with
                                    this Privacy Policy, including but not limited to your consent for sharing your
                                    information as per this privacy policy.</p>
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
    title: 'Privacy Policy | RechargeZap',
    meta: [
        {
            name: 'description',
            content: 'Read the privacy policy of RechargeZap to understand how we protect your data. Learn about our data collection, usage, and security practices.'
        }
    ]
});

</script>
