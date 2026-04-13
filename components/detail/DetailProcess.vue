<template>
    <div id="process" class="custom-container my-4 lg:my-8">
        <div class="rounded-lg bg-white overflow-hidden shadow-[0px_8px_28px_rgb(0_0_0_/_10%)] p-8">
            <CommonHeading :title="processDetails.title" :subTitle="processDetails.subTitle" />
            <div class="w-full md:w-10/12">
                <DataTable :value="productsTable" stripedRows showGridlines>
                    <Column field="visa" header="Visa" :pt="{ headercell: { class: 'bg-[#0057f70f]' } }"></Column>
                    <Column field="validity" header="Validity" :pt="{ headercell: { class: 'bg-[#0057f70f]' } }">
                    </Column>
                    <Column field="maximumStay" header="Maximum Stay" :pt="{ headercell: { class: 'bg-[#0057f70f]' } }">
                    </Column>
                    <Column field="processingTime" header="Processing Time"
                        :pt="{ headercell: { class: 'bg-[#0057f70f]' } }"></Column>
                </DataTable>
                <ul class="text-[#888888] list-disc pl-10 my-4">
                    <li v-for="(item, index) in processDetails.items" :key="index">{{ item }}</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>


const props = defineProps({
    processDetails: {
        type: Object,
        required: true
    },
    productsTable: {
        type: Array,
        required: true
    }
});

</script>

<style scoped></style>
