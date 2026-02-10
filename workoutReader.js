const fs = require('fs');
const csv = require('csv-parser');

function workoutCalculator(filepath) {
    return new Promise(async (resolve, reject) => {
        try {
            await fs.promises.access(filepath, fs.constants.F_OK);
        } catch (err) {
            return reject(new Error(`CSV file not found: ${filepath}`));
        }

        const results = [];

        fs.createReadStream(filepath)
            .pipe(csv())
            .on('data', (row) => results.push(row))
            .on('end', () => {
                const totalWorkouts = results.length;
                let totalMinutes = 0;
                for (let i = 0; i < results.length; i++) {
                    totalMinutes += parseInt(results[i].duration);
                }
                console.log(`Total workouts: ${totalWorkouts}`);
                console.log(`Total minutes: ${totalMinutes}`);
                resolve({ totalWorkouts, totalMinutes });
            })
            .on('error', (error) => {
                reject(error);
            });
    });
}

module.exports = { workoutCalculator };