const fs = require('fs/promises');

async function healthMetricsCounter(filepath) {
    try {
        await fs.access(filepath);

        const data = await fs.readFile(filepath, 'utf8');

        // Parse JSON
        const healthData = JSON.parse(data);
        const totalEntries = healthData.metrics.length;

        console.log(`Total health entries: ${totalEntries}`);

        // return object
        return { user: healthData.user, totalEntries };
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log('❌ Health data file not found - check the file path');
        } else if (error.name === 'SyntaxError') {
            console.log('❌ Invalid JSON - check the file format');
        } else {
            console.log('❌ Unknown error:', error.message);
        }
        return null;
    }
}

module.exports = { healthMetricsCounter };
