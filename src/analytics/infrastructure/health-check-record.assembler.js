import {HealthCheckRecord} from "../domain/model/health-check-record.entity.js";

/**
 * Assembler for converting API resources to HealthCheckRecord entities.
 * @class
 * @summary Converts API resources to HealthCheckRecord entities.
 * @author [Tu Nombre y Apellido]
 */
export class HealthCheckRecordAssembler {
    /**
     * Converts a plain resource object to a HealthCheckRecord entity.
     * @param {Object} resource - The resource object representing a record.
     * @returns {HealthCheckRecord} The corresponding HealthCheckRecord entity.
     */
    static toEntityFromResource(resource) {
        return new HealthCheckRecord({...resource})
    }

    /**
     * Converts an API response to an array of HealthCheckRecord entities.
     * @param {import('axios').AxiosResponse} response - The API response containing record data.
     * @returns {HealthCheckRecord[]} Array of HealthCheckRecord entities.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}, ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array ? response.data : response.data['health-checks'];

        return resources.map(resource => this.toEntityFromResource(resource));
    }
}