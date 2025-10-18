<script setup>
import {useI18n} from "vue-i18n";
import useAnalyticsStore from "../../application/analytics.store.js";
import {onMounted} from "vue";

const { t } = useI18n();
const store = useAnalyticsStore();
const { healthCheckRecords, healthChecksLoaded, errors, fetchAllHealthCheckRecords, fetchBaseData } = store;

onMounted(() => {
  fetchBaseData(); // Asegura que Treadmills y Centers estén cargados
  fetchAllHealthCheckRecords();
});

// Helper function to get nested properties for DataTable (Center Name)
const getCenterName = (data) => {
  return data.treadmill?.center?.name || 'N/A';
}

const getSerialNumber = (data) => {
  return data.treadmill?.serialNumber || 'N/A';
}

</script>

<template>
  <div class="p-4">
    <h1>{{ t('health-checks.title') }}</h1>
    <pv-data-table
        :loading="!healthChecksLoaded"
        :rows="10"
        :rows-per-page-options="[10, 20, 50]"
        :value="healthCheckRecords"
        paginator
        sort-mode="multiple"
        striped-rows
        table-style="min-width: 50rem">

      <pv-column :header="t('health-checks.record-id')" field="id" sortable filter />

      <pv-column :header="t('health-checks.treadmill-id')" field="treadmillId" sortable filter />

      <pv-column :header="t('health-checks.serial-number')" :field="getSerialNumber" sortable>
        <template #body="slotProps">
          {{ getSerialNumber(slotProps.data) }}
        </template>
      </pv-column>

      <pv-column :header="t('health-checks.center-name')" :field="getCenterName" sortable>
        <template #body="slotProps">
          {{ getCenterName(slotProps.data) }}
        </template>
        <template #filter="{filterModel, filterCallback}">
          <pv-input-text
              v-model="filterModel.value"
              type="text"
              @input="filterCallback()"
              :placeholder="t('health-checks.center-name-filter')"
              class="p-column-filter"
          />
        </template>
      </pv-column>

      <pv-column :header="t('health-checks.date')" field="formattedDate" sortable filter />

      <pv-column :header="t('health-checks.time')" field="formattedTime" sortable filter />

      <pv-column :header="t('health-checks.volts')" field="volts" sortable filter />

      <pv-column :header="t('health-checks.watts')" field="watts" sortable filter />

      <pv-column :header="t('health-checks.hp')" field="hp" sortable filter />

    </pv-data-table>
    <div v-if="errors.length" class="text-red-500 mt-3">
      {{ t('errors.occurred') }}: {{ errors.map(e => e.message).join(', ') }}
    </div>
  </div>
</template>

<style scoped>

</style>