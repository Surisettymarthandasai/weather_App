// Configuration Template
// Copy this file to config.js and add your own API key

const config = {
    // Get your free API key from: https://openweathermap.org/api
    apiKey: 'YOUR_API_KEY_HERE',

    // API endpoints (no need to change these)
    weatherUrl: 'https://api.openweathermap.org/data/2.5/weather',
    forecastUrl: 'https://api.openweathermap.org/data/2.5/forecast',

    // Optional: Customize these settings
    units: 'metric', // 'metric' for Celsius, 'imperial' for Fahrenheit
    language: 'en'   // Language code for weather descriptions
};

// Note: Make sure config.js is in your .gitignore file
// to prevent accidentally sharing your API key!
