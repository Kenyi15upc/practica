/**
 * Service class for calculating average performance metrics.
 * @class
 * @summary Handles the calculation of average performance metrics from health check records.
 * @author [Tu Nombre y Apellido]
 */
export class AveragePerformanceService {
    /**
     * Calculates the average performance metrics (volts, watts, hp)
     * only considering records where the treadmill was running (hp > 0).
     *
     * @param {import('../domain/model/health-check-record.entity.js').HealthCheckRecord[]} records - The array of health check records.
     * @returns {{volts: number, watts: number, hp: number}} The calculated average metrics.
     */
    static calculateAverages(records) {
        // 1. Filter out records where the equipment was not operating (hp = 0)
        const operatingRecords = records.filter(record => record.hp > 0);

        if (operatingRecords.length === 0) {
            return { volts: 0, watts: 0, hp: 0 };
        }

        // 2. Use reduce to sum the values
        const sum = operatingRecords.reduce((acc, record) => {
            acc.volts += record.volts;
            acc.watts += record.watts;
            acc.hp += record.hp;
            return acc;
        }, { volts: 0, watts: 0, hp: 0 });

        // 3. Calculate averages
        const count = operatingRecords.length;

        return {
            volts: sum.volts / count,
            watts: sum.watts / count,
            hp: sum.hp / count,
        };
    }
}