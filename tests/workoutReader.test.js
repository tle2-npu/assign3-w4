// Test your workoutReader.js module here
const path = require('path');
const { workoutCalculator } = require('../workoutReader');

describe('workoutCalculator', () => {
    test('reads and processes valid CSV file', async () => {
        const filepath = path.join(__dirname, '../data/workouts.csv');
        const result = await workoutCalculator(filepath);

        expect(result.totalWorkouts).toBe(10);
        expect(result.totalMinutes).toBe(330);
    });

    test('throws error when CSV file is missing', async () => {
        await expect(workoutCalculator('missing.csv')).rejects.toThrow('CSV file not found');
    });
});