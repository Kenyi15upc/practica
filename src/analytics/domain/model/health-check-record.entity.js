import {Treadmill} from "./treadmill.entity.js";

/**
 * Represents a Health Check Record entity.
 * @class
 * @summary Defines the structure for a Treadmill's health check record.
 * @author [Tu Nombre y Apellido]
 */
export class HealthCheckRecord {
    /**
     * Creates a new HealthCheckRecord instance.
     * @param {Object} params - The parameters for the record.
     * @param {?number} [params.id=null] - The unique identifier for the record.
     * @param {?number} [params.treadmillId=null] - The ID of the associated treadmill.
     * @param {number} [params.year=0] - The year of the record.
     * @param {number} [params.month=0] - The month of the record.
     * @param {number} [params.day=0] - The day of the record.
     * @param {number} [params.hour=0] - The hour of the record.
     * @param {number} [params.minutes=0] - The minutes of the record.
     * @param {number} [params.seconds=0] - The seconds of the record.
     * @param {number} [params.volts=0] - Voltage reading (Volts).
     * @param {number} [params.watts=0] - Power consumption reading (Watts).
     * @param {number} [params.hp=0] - Horse Power reading (HP).
     * @param {?Treadmill} [params.treadmill=null] - The associated Treadmill entity.
     */
    constructor({
                    id = null, treadmillId = null, year = 0, month = 0, day = 0, hour = 0, minutes = 0, seconds = 0,
                    volts = 0, watts = 0, hp = 0, treadmill = null
                }) {
        this.id = id;
        this.treadmillId = treadmillId;
        this.year = year;
        this.month = month;
        this.day = day;
        this.hour = hour;
        this.minutes = minutes;
        this.seconds = seconds;
        this.volts = volts;
        this.watts = watts;
        this.hp = hp;
        this.treadmill = treadmill instanceof Treadmill ? treadmill : null;
    }

    /**
     * Gets the formatted date (YYYY-MM-DD).
     * @readonly
     * @returns {string}
     */
    get formattedDate() {
        return `${String(this.year).padStart(4, '0')}-${String(this.month).padStart(2, '0')}-${String(this.day).padStart(2, '0')}`;
    }

    /**
     * Gets the formatted time (HH:MM:SS).
     * @readonly
     * @returns {string}
     */
    get formattedTime() {
        return `${String(this.hour).padStart(2, '0')}:${String(this.minutes).padStart(2, '0')}:${String(this.seconds).padStart(2, '0')}`;
    }
}