const path = require('path');
const { healthMetricsCounter } = require('../healthReader');

describe('healthMetricsCounter', () => {
    test('reads valid health JSON file', async () => {
        const filepath = path.join(__dirname, '../data/health-metrics.json');
        const result = await healthMetricsCounter(filepath);

        expect(result).not.toBeNull();
        expect(result.user).toBe('Alex');
        expect(result.totalEntries).toBe(8);
    });

    test('returns null when file is missing', async () => {
        const result = await healthMetricsCounter('missing.json');
        expect(result).toBeNull();
    });
});