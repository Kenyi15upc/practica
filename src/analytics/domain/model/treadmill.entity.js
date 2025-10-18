import {Center} from "./center.entity.js";

/**
 * Represents a Treadmill entity.
 * @class
 * @summary Defines the structure for a Treadmill.
 * @author [Tu Nombre y Apellido]
 */
export class Treadmill {
    /**
     * Creates a new Treadmill instance.
     * @param {Object} params - The parameters for the treadmill.
     * @param {?number} [params.id=null] - The unique identifier for the treadmill.
     * @param {string} [params.serialNumber=''] - The serial number of the treadmill.
     * @param {?number} [params.centerId=null] - The ID of the center where the treadmill is located.
     * @param {?Center} [params.center=null] - The Center instance associated with the treadmill.
     */
    constructor({ id = null, serialNumber = '', centerId = null, center = null }) {
        this.id = id;
        this.serialNumber = serialNumber;
        this.centerId = centerId;
        this.center = center instanceof Center ? center : null;
    }
}