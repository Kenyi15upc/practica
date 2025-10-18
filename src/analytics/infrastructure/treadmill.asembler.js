import {Treadmill} from "../domain/model/treadmill.entity.js";

/**
 * Assembler for converting API resources to Treadmill entities.
 * @class
 * @summary Converts API resources to Treadmill entities.
 * @author [Tu Nombre y Apellido]
 */
export class TreadmillAssembler {
    /**
     * Converts a plain resource object to a Treadmill entity.
     * @param {Object} resource - The resource object representing a treadmill.
     * @returns {Treadmill} The corresponding Treadmill entity.
     */
    static toEntityFromResource(resource) {
        return new Treadmill({...resource})
    }

    /**
     * Converts an API response to an array of Treadmill entities.
     * @param {import('axios').AxiosResponse} response - The API response containing treadmill data.
     * @returns {Treadmill[]} Array of Treadmill entities.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}, ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array ? response.data : response.data['treadmills'];

        return resources.map(resource => this.toEntityFromResource(resource));
    }
}