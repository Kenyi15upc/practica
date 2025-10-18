/**
 * Pinia store for managing centers, treadmills, and health check records in the analytics context.
 *
 * @module useAnalyticsStore
 */
import {defineStore} from "pinia";
import {computed, ref} from "vue";
import {AnalyticsApi} from "../infrastructure/analytics-api.js";
import {CenterAssembler} from "../infrastructure/center.assembler.js";
import {TreadmillAssembler} from "@/analytics/infrastructure/treadmill.asembler.js";
import {HealthCheckRecordAssembler} from "../infrastructure/health-check-record.assembler.js";
import {Treadmill} from "../domain/model/treadmill.entity.js";
import {Center} from "../domain/model/center.entity.js";
import {HealthCheckRecord} from "../domain/model/health-check-record.entity.js";

const analyticsApi = new AnalyticsApi();

/**
 * Store for analytics context.
 */
const useAnalyticsStore = defineStore('analytics', () => {
    /**
     * List of Center entities.
     * @type {import('vue').Ref<Center[]>}
     */
    const centers = ref([]);
    /**
     * List of Treadmill entities.
     * @type {import('vue').Ref<Treadmill[]>}
     */
    const treadmills = ref([]);
    /**
     * List of HealthCheckRecord entities.
     * @type {import('vue').Ref<HealthCheckRecord[]>}
     */
    const healthCheckRecords = ref([]);
    /**
     * List of errors encountered during API operations.
     * @type {import('vue').Ref<Error[]>}
     */
    const errors = ref([]);

    /**
     * Whether base data (centers, treadmills) have been loaded.
     * @type {import('vue').Ref<boolean>}
     */
    const baseDataLoaded = ref(false);

    /**
     * Whether all health check records have been loaded.
     * @type {import('vue').Ref<boolean>}
     */
    const healthChecksLoaded = ref(false);

    /**
     * Map of treadmill ID to Treadmill entity.
     * @type {import('vue').ComputedRef<Map<number, Treadmill>>}
     */
    const treadmillsMap = computed(() => {
        return new Map(treadmills.value.map(t => [t.id, t]));
    });

    /**
     * Map of center ID to Center entity.
     * @type {import('vue').ComputedRef<Map<number, Center>>}
     */
    const centersMap = computed(() => {
        return new Map(centers.value.map(c => [c.id, c]));
    });

    /**
     * Fetches all centers and treadmills from the API and updates state.
     * @function
     * @returns {void}
     */
    function fetchBaseData() {
        if (baseDataLoaded.value) return;
        Promise.all([
            analyticsApi.getCenters(),
            analyticsApi.getTreadmills()
        ]).then(([centersResponse, treadmillsResponse]) => {
            centers.value = CenterAssembler.toEntitiesFromResponse(centersResponse);
            treadmills.value = TreadmillAssembler.toEntitiesFromResponse(treadmillsResponse);
            baseDataLoaded.value = true;
            // Associate center to treadmill
            treadmills.value.forEach(t => {
                t.center = centersMap.value.get(t.centerId);
            });
        }).catch(error => {
            errors.value.push(error);
        });
    }

    /**
     * Fetches all health check records and links them to their respective treadmill and center.
     * @function
     * @returns {void}
     */
    function fetchAllHealthCheckRecords() {
        if (healthChecksLoaded.value) return;

        // Ensure base data (treadmills/centers) is loaded first
        if (!baseDataLoaded.value) {
            fetchBaseData();
        }

        analyticsApi.getAllHealthChecks().then(response => {
            healthCheckRecords.value = HealthCheckRecordAssembler.toEntitiesFromResponse(response);
            healthChecksLoaded.value = true;
            // Associate treadmill and center data to each record
            healthCheckRecords.value.forEach(record => {
                const treadmill = treadmillsMap.value.get(record.treadmillId);
                if (treadmill) {
                    record.treadmill = treadmill;
                }
            });
        }).catch(error => {
            errors.value.push(error);
        });
    }

    return {
        centers,
        treadmills,
        healthCheckRecords,
        errors,
        baseDataLoaded,
        healthChecksLoaded,
        fetchBaseData,
        fetchAllHealthCheckRecords,
    }
});

export default useAnalyticsStore;