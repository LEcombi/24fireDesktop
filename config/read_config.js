const fs = require('fs');

function readConfig() {
    try {
        const data = fs.readFileSync('config/config.json', 'utf8');
        const config = JSON.parse(data);
        return config;
    } catch (err) {
        throw err;
    }
}

module.exports = readConfig;