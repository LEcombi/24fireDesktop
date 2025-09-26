const read_config = require('../config/read_config');

async function getUserServer() {
    // read the config
    const config = read_config();
    const api_key = config["24fire-api-key"]

    // get information from 24fire api
    try {
        const response = await fetch('https://manage.24fire.de/api/account/services', {
            method: 'GET',
            headers: {
                'X-Fire-Apikey': api_key,
                'Content-Type': 'application/json'
            }
        });
        //throw error if response not ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        // parse response as json
        const data = await response.json();
        return data;
        // throw error if fetch fails
    } catch (error) {
        console.error('Fetch error:', error);
        return null;
    }
    
}

module.exports = getUserServer;