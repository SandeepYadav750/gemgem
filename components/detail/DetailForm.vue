<template>
    <FormKit type="form" id="queryForm" :form-class="submitted ? 'hide' : 'show'" submit-label="Register"
        @submit="handleSubmit" :actions="false" #default="{ value }">
        <div
            class="bg-gradient-to-r from-[#F4CE73] to-[#79CCBF] p-2 md:p-4 rounded-lg mb-4 flex items-center gap-2 font-bold text-[#1D2E77] text-sm">
            <img src="/images/detail/alarm.svg" alt="formwatch" class="w-[30px]" />It Takes less than 2
            minutes to Apply
        </div>
        <FormKit type="text" name="name" v-model="name" label="Name" placeholder="Enter Name" validation="required" />
        <FormKit type="email" name="email" v-model="email" label="Email ID" placeholder="Enter Email ID"
            validation="required|email" />
        <FormKit type="tel" name="mobile" v-model="number" label="Mobile Number" placeholder="Enter Mobile Number"
            validation="required|contains_numeric|length:10,10" minlength="10" maxlength="10" />
        <FormKit type="select" name="visa" v-model="visa" label="Visa Type" placeholder="Select type"
            :options="visaOptions" validation="required" />
        <FormKit type="select" name="travellers" v-model="travellers" label="Travellers" placeholder="Select type"
            :options="['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']" validation="required" />
        <!-- <FormKit type="submit" label="Apply" :classes="{ input: '!w-full !bg-[#546AC9]' }" /> -->
        <FormKit type="submit" :disabled="loading" :classes="{ input: '!w-full !bg-[#546AC9] ' }">
            <div class="flex items-center justify-center space-x-2">
                <span v-if="loading" class="pi pi-spin pi-spinner"></span>
                <span>{{ loading ? 'Submitting...' : 'Apply' }}</span>
            </div>
        </FormKit>
    </FormKit>
    <!-- <div v-if="loading" class="flex justify-center items-center">
        <img src="/images/flight.png" alt="Loading..." class="w-8 h-8 animate-spin" />
    </div> -->
    <div v-if="submitted" :style="{ opacity: errorOpacity, transition: 'opacity 0.5s ease' }">
        <h2 class="text-xl text-green-500">Submission successful!</h2>
    </div>
    <div class="flex flex-col items-center justify-center gap-4">
        <div class="flex flex-col items-center justify-center">
            <img src="/images/detail/callNow.png" alt="callNow" class="w-[200px]" format="webp" loading="lazy"/>
            <p class="text-[#2D3748] font-bold">Need help?</p>
            <p class="text-[#718096] font-bold">Please check our docs</p>
        </div>
        <NuxtLink to="tel:8448740369"
            class="bg-[#3F65E6] text-white py-2 px-4 rounded-md text-sm hover:shadow-[0px_0px_12px_rgb(0_0_0_/_50%)]">
            Call Now
        </NuxtLink>
    </div>
</template>

<script setup lang="ts">
import "@formkit/themes/genesis";
import { reset } from "@formkit/core";
import emailjs from 'emailjs-com'; // Import emailjs

const props = defineProps<{
    visaOptions: string[],
    country?: string
}>();

const submitted = ref(false);
const name = ref('');
const email = ref('');
const number = ref('');
const visa = ref('');
const travellers = ref('');
const country = ref('');
const loading = ref(false);


const initialize = () => {
    submitted.value = false;
    name.value = "";
    email.value = "";
    number.value = "";
    visa.value = "";
    travellers.value = "";
    country.value = "";
};

onMounted(() => {
    initialize();
});

const handleSubmit = (event) => {
    // console.log('Event:', event); // Debugging log
    if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
    }
    loading.value = true;  // Set loading to true when form submission starts
    sendEmail();
};

const sendEmail = async () => {

    const serviceID = 'service_5wwkmce';
    const templateID = 'template_mainForm';
    const userID = 'xZdvhEv-7OnsD8mnh';

    const templateParams = {
        name: name.value,
        email: email.value,
        number: number.value,
        visa: visa.value,
        travellers: travellers.value,
        country: props.country,
    };

    // console.log('Sending email with params:', templateParams); // Debugging log

    emailjs.send(serviceID, templateID, templateParams, userID)
        .then(response => {
            // console.log('Email sent successfully!', response.status, response.text);
            // alert('Email sent successfully!');
        })
        .catch(error => {
            // console.error('Failed to send email.', error);
            // alert('Failed to send email.');
        });
    // console.log('Form submitted'); // Debugging log
    await new Promise((r) => setTimeout(r, 1000));
    loading.value = false;  // Set loading to false after email is sent
    submitted.value = true;

    reset("queryForm");
};

const errorOpacity = ref(1);
watch(submitted, () => {
    if (submitted.value == true) {
        setTimeout(() => {
            submitted.value = false;
        }, 6000);

        const timer = setInterval(() => {
            errorOpacity.value -= 0.02;
            if (errorOpacity.value <= 0.6) {
                submitted.value = false;
                clearInterval(timer);
            }
        }, 200);
        errorOpacity.value = 1;
    }
});

</script>

<style scoped></style>