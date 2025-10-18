<script setup>
import {useI18n} from "vue-i18n";
import {onMounted, computed} from "vue";
import useAnalyticsStore from "@/analytics/application/analytics.store.js";
import {AveragePerformanceService} from "@/analytics/application/average-perfomance.service.js";

const { t, locale } = useI18n();
const store = useAnalyticsStore();
const { errors, healthCheckRecords, healthChecksLoaded, fetchAllHealthCheckRecords } = store;

onMounted(() => {
  fetchAllHealthCheckRecords();
});

const averageMetrics = computed(() => {
  if (!healthChecksLoaded.value) return { volts: 0, watts: 0, hp: 0 };
  return AveragePerformanceService.calculateAverages(healthCheckRecords.value);
});

const formatNumber = (value) => {
  return new Intl.NumberFormat(locale.value, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

</script>

<template>
  <div class="align-content-start justify-content-start m-4">
    <h1>{{  t('home.title') }}</h1>
    <pv-card class="mt-4 p-4">
      <template #title>{{ t('home.average-performance-title') }}</template>
      <template #content>
        <div v-if="healthChecksLoaded" class="grid p-fluid">
          <div class="col-12 md:col-4">
            <h4 class="text-secondary">{{ t('home.volts') }}</h4>
            <p class="text-xl">{{ formatNumber(averageMetrics.volts) }} V</p>
          </div>
          <div class="col-12 md:col-4">
            <h4 class="text-secondary">{{ t('home.watts') }}</h4>
            <p class="text-xl">{{ formatNumber(averageMetrics.watts) }} W</p>
          </div>
          <div class="col-12 md:col-4">
            <h4 class="text-secondary">{{ t('home.hp') }}</h4>
            <p class="text-xl">{{ formatNumber(averageMetrics.hp) }} HP</p>
          </div>
        </div>
        <div v-else>
          <p>{{ t('home.loading-data') }}</p>
        </div>
      </template>
    </pv-card>

    <div v-if="errors.length" class="text-red-500 mt-3">
      {{ t('errors.occurred') }}: {{ errors.map(e => e.message).join(', ') }}
    </div>
  </div>
</template>

<style scoped>

</style>