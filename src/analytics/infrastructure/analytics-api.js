import {BaseApi} from "../../shared/infrastructure/base-api.js";
import {BaseEndpoint} from "../../shared/infrastructure/base-endpoint.js";

const treadmillsEndpointPath    = "/treadmills";
const centersEndpointPath       = "/centers";
const healthChecksEndpointPath  = "/health-checks";

/**
 * AnalyticsApi class to handle API operations for Analytics context.
 * Extends BaseApi and provides operations for centers, treadmills, and health check records.
 *
 * @class
 * @extends BaseApi
 * @summary API methods for TechnoRun Analytics data.
 * @author [Tu Nombre y Apellido]
 */
export class AnalyticsApi extends BaseApi {
    /**
     * @type {BaseEndpoint}
     * @private
     */
    #centersEndpoint;
    /**
     * @type {BaseEndpoint}
     * @private
     */
    #treadmillsEndpoint;
    /**
     * @type {BaseEndpoint}
     * @private
     */
    #healthChecksEndpoint;


    /**
     * Initializes endpoints for centers, treadmills, and health checks.
     */
    constructor() {
        super();
        this.#centersEndpoint = new BaseEndpoint(this, centersEndpointPath);
        this.#treadmillsEndpoint = new BaseEndpoint(this, treadmillsEndpointPath);
        this.#healthChecksEndpoint = new BaseEndpoint(this, healthChecksEndpointPath);
    }

    /**
     * Fetches all centers.
     * @returns {Promise<import('axios').AxiosResponse>}
     */
    getCenters() {
        return this.#centersEndpoint.getAll();
    }

    /**
     * Fetches all treadmills.
     * @returns {Promise<import('axios').AxiosResponse>}
     */
    getTreadmills() {
        return this.#treadmillsEndpoint.getAll();
    }

    /**
     * Fetches all health check records.
     * @returns {Promise<import('axios').AxiosResponse>}
     */
    getAllHealthChecks() {
        return this.#healthChecksEndpoint.getAll();
    }

    /**
     * Fetches health check records for a specific treadmill.
     * @param {number|string} treadmillId - The ID of the treadmill.
     * @returns {Promise<import('axios').AxiosResponse>}
     */
    getHealthChecksByTreadmillId(treadmillId) {
        return this.http.get(`${treadmillsEndpointPath}/${treadmillId}${healthChecksEndpointPath}`);
    }
}