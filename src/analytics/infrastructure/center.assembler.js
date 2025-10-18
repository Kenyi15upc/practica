import {Center} from "../domain/model/center.entity.js";

/**
 * Assembler for converting API resources to Center entities.
 * @class
 * @summary Converts API resources to Center entities.
 * @author [Tu Nombre y Apellido]
 */
export class CenterAssembler {
    /**
     * Converts a plain resource object to a Center entity.
     * @param {Object} resource - The resource object representing a center.
     * @returns {Center} The corresponding Center entity.
     */
    static toEntityFromResource(resource) {
        return new Center({...resource})
    }

    /**
     * Converts an API response to an array of Center entities.
     * @param {import('axios').AxiosResponse} response - The API response containing center data.
     * @returns {Center[]} Array of Center entities.
     */
    static toEntitiesFromResponse(response) {
        if (response.status !== 200) {
            console.error(`${response.status}, ${response.statusText}`);
            return [];
        }
        let resources = response.data instanceof Array ? response.data : response.data['centers'];

        return resources.map(resource => this.toEntityFromResource(resource));
    }
}