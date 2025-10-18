/**
 * Represents a Marathon Center entity.
 * @class
 * @summary Defines the structure for a Marathon Center.
 * @author [Tu Nombre y Apellido]
 */
export class Center {
    /**
     * Creates a new Center instance.
     * @param {Object} params - The parameters for the center.
     * @param {?number} [params.id=null] - The unique identifier for the center.
     * @param {string} [params.name=''] - The name of the center (e.g., Los Angeles, New York).
     */
    constructor({ id = null, name = ''}) {
        this.id = id;
        this.name = name;
    }
}