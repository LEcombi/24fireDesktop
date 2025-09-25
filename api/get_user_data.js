const readConfig = require('../config/read_config');
function getUserData() {
    // read the config and get the API key
    const config = readConfig();
    const api_key = config["24fire-api-key"];
    console.log(api_key);

    fetch('https://manage.24fire.de/api/account', {
        method: 'GET',
        headers: {
            'X-Fire-Apikey': api_key,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log(data);
        // Hier kannst du die Daten weiterverarbeiten oder zurückgeben
    })
    .catch(error => {
        console.error('Fetch error:', error);
    });
}

module.exports = getUserData;