// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing app...');

    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.error('Three.js failed to load!');
        alert('Error: 3D library failed to load. Please check your internet connection and refresh the page.');
        return;
    }

    const apiKey = '8a918a626f67465491fb7df9c5a172a3';
    const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    const forecastUrl = 'https://api.openweathermap.org/data/2.5/forecast';

    // DOM Elements
    const locationInput = document.getElementById('locationInput');
    const searchButton = document.getElementById('searchButton');
    const locationElement = document.getElementById('location');
    const temperatureElement = document.getElementById('temperature');
    const descriptionElement = document.getElementById('description');
    const humidityElement = document.getElementById('humidity');
    const rainElement = document.getElementById('rain');
    const windElement = document.getElementById('wind');
    const globeContainer = document.getElementById('globeContainer');
    const themeToggle = document.getElementById('themeToggle');
    const compareInput = document.getElementById('compareInput');
    const compareButton = document.getElementById('compareButton');
    const comparisonResult = document.getElementById('comparisonResult');
    const forecastSection = document.getElementById('forecastSection');
    const forecastCards = document.getElementById('forecastCards');
    const alertBanner = document.getElementById('alertBanner');
    const autocompleteList = document.getElementById('autocompleteList');
    const particleCanvas = document.getElementById('particleCanvas');
    const weatherIcon = document.getElementById('weatherIcon');

    let globe;
    let currentWeatherData = null;
    let particles = [];

    // ==================== GLOBE INITIALIZATION ====================
    function initGlobe() {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, globeContainer.offsetWidth / globeContainer.offsetHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(globeContainer.offsetWidth, globeContainer.offsetHeight);
        globeContainer.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(5, 32, 32);
        const texture = new THREE.TextureLoader().load('assets/images/img.jpg');
        const material = new THREE.MeshBasicMaterial({ map: texture });
        const sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        camera.position.z = 10;

        function animate() {
            requestAnimationFrame(animate);
            sphere.rotation.y += 0.002;
            renderer.render(scene, camera);
        }
        animate();

        globe = { scene, camera, renderer, sphere };
    }

    // Easing function for smooth animation (easeInOutCubic)
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    // Enhanced globe rotation with smooth camera animation
    function updateGlobe(lat, lon) {
        if (!globe) return;

        const targetPhi = (90 - lat) * (Math.PI / 180);
        const targetTheta = (lon + 180) * (Math.PI / 180);

        // Store current rotation
        const startPhi = globe.sphere.rotation.x;
        const startTheta = globe.sphere.rotation.y;
        const startZoom = globe.camera.position.z;

        // Animation parameters
        const duration = 2000; // 2 seconds
        const zoomOutDistance = 15; // Zoom out distance
        const finalZoom = 8; // Final zoom level
        const startTime = Date.now();

        // Animation loop
        function animateRotation() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeInOutCubic(progress);

            // Zoom out in first half, zoom in during second half
            let currentZoom;
            if (progress < 0.5) {
                // Zoom out
                currentZoom = startZoom + (zoomOutDistance - startZoom) * (progress * 2);
            } else {
                // Zoom in
                currentZoom = zoomOutDistance + (finalZoom - zoomOutDistance) * ((progress - 0.5) * 2);
            }

            // Interpolate rotation
            globe.sphere.rotation.x = startPhi + (targetPhi - startPhi) * easedProgress;
            globe.sphere.rotation.y = startTheta + (targetTheta - startTheta) * easedProgress;
            globe.camera.position.z = currentZoom;

            // Continue animation until complete
            if (progress < 1) {
                requestAnimationFrame(animateRotation);
            }
        }

        animateRotation();
    }

    // ==================== PARTICLE SYSTEM ====================
    class Particle {
        constructor(type) {
            this.type = type;
            this.reset();
        }

        reset() {
            this.x = Math.random() * particleCanvas.width;
            this.y = this.type === 'snow' ? Math.random() * particleCanvas.height : -10;
            this.speed = this.type === 'snow' ? Math.random() * 1 + 0.5 : Math.random() * 4 + 2;
            this.size = this.type === 'snow' ? Math.random() * 3 + 2 : Math.random() * 2 + 1;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.wind = this.type === 'snow' ? Math.random() * 0.5 - 0.25 : 0;
        }

        update() {
            this.y += this.speed;
            this.x += this.wind;

            if (this.y > particleCanvas.height) {
                this.reset();
            }
            if (this.x < 0 || this.x > particleCanvas.width) {
                this.x = Math.random() * particleCanvas.width;
            }
        }

        draw(ctx) {
            ctx.beginPath();
            if (this.type === 'rain') {
                ctx.strokeStyle = `rgba(174, 194, 224, ${this.opacity})`;
                ctx.lineWidth = this.size;
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x, this.y + 10);
                ctx.stroke();
            } else if (this.type === 'snow') {
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function initParticles(type, count = 100) {
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(type));
        }
    }

    function animateParticles() {
        const ctx = particleCanvas.getContext('2d');
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;

        function draw() {
            ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            particles.forEach(particle => {
                particle.update();
                particle.draw(ctx);
            });
            requestAnimationFrame(draw);
        }
        draw();
    }

    // ==================== DYNAMIC BACKGROUNDS ====================
    function updateBackground(weatherCondition, isNight = false) {
        const body = document.body;
        body.className = ''; // Clear existing classes

        const condition = weatherCondition.toLowerCase();

        if (isNight && (condition.includes('clear') || condition.includes('few clouds'))) {
            body.classList.add('clear-night');
        } else if (condition.includes('clear') || condition.includes('sun')) {
            body.classList.add('sunny');
        } else if (condition.includes('rain') || condition.includes('drizzle')) {
            body.classList.add('rainy');
            initParticles('rain', 150);
            animateParticles();
        } else if (condition.includes('snow')) {
            body.classList.add('snowy');
            initParticles('snow', 100);
            animateParticles();
        } else if (condition.includes('thunder')) {
            body.classList.add('thunderstorm');
            initParticles('rain', 200);
            animateParticles();
        } else if (condition.includes('cloud')) {
            body.classList.add('cloudy');
        }
    }

    // ==================== ANIMATED WEATHER ICONS ====================
    function drawWeatherIcon(condition) {
        const ctx = weatherIcon.getContext('2d');
        ctx.clearRect(0, 0, 80, 80);

        const cond = condition.toLowerCase();

        if (cond.includes('clear') || cond.includes('sun')) {
            // Draw sun
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.arc(40, 40, 20, 0, Math.PI * 2);
            ctx.fill();

            // Sun rays
            for (let i = 0; i < 8; i++) {
                const angle = (Math.PI * 2 * i) / 8;
                ctx.beginPath();
                ctx.moveTo(40 + Math.cos(angle) * 25, 40 + Math.sin(angle) * 25);
                ctx.lineTo(40 + Math.cos(angle) * 35, 40 + Math.sin(angle) * 35);
                ctx.strokeStyle = '#ffd700';
                ctx.lineWidth = 3;
                ctx.stroke();
            }
        } else if (cond.includes('cloud')) {
            // Draw cloud
            ctx.fillStyle = '#e0e0e0';
            ctx.beginPath();
            ctx.arc(30, 45, 15, 0, Math.PI * 2);
            ctx.arc(45, 40, 18, 0, Math.PI * 2);
            ctx.arc(60, 45, 15, 0, Math.PI * 2);
            ctx.fill();
        } else if (cond.includes('rain')) {
            // Draw cloud
            ctx.fillStyle = '#9ca3af';
            ctx.beginPath();
            ctx.arc(30, 35, 12, 0, Math.PI * 2);
            ctx.arc(45, 30, 15, 0, Math.PI * 2);
            ctx.arc(60, 35, 12, 0, Math.PI * 2);
            ctx.fill();

            // Draw rain
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.moveTo(30 + i * 15, 50);
                ctx.lineTo(25 + i * 15, 65);
                ctx.stroke();
            }
        } else if (cond.includes('snow')) {
            // Draw snowflakes
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                const x = 25 + i * 15;
                const y = 40 + (i % 2) * 15;
                // Snowflake pattern
                ctx.beginPath();
                ctx.moveTo(x - 8, y);
                ctx.lineTo(x + 8, y);
                ctx.moveTo(x, y - 8);
                ctx.lineTo(x, y + 8);
                ctx.moveTo(x - 6, y - 6);
                ctx.lineTo(x + 6, y + 6);
                ctx.moveTo(x - 6, y + 6);
                ctx.lineTo(x + 6, y - 6);
                ctx.stroke();
            }
        }
    }

    // ==================== WEATHER FETCHING ====================
    function fetchWeather(location) {
        const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (data.cod === 200) {
                    currentWeatherData = data;
                    displayWeather(data);
                    fetchForecast(location);

                    // Check for weather alerts (simulated)
                    checkWeatherAlerts(data);
                } else {
                    showError('Location not found');
                }
            })
            .catch(error => {
                console.error('Error fetching weather data:', error);
                showError('Failed to fetch weather data');
            });
    }

    function displayWeather(data) {
        const { name, main, weather, coord, wind } = data;
        const rain = data.rain ? `${data.rain['1h']} mm` : 'No rain';
        const isNight = isNightTime(data.timezone);

        locationElement.textContent = `${name}`;
        temperatureElement.textContent = `${Math.round(main.temp)}°C`;
        descriptionElement.textContent = weather[0].description;
        humidityElement.textContent = `💧 Humidity: ${main.humidity}%`;
        rainElement.textContent = `🌧️ Rain: ${rain}`;
        windElement.textContent = `💨 Wind: ${wind.speed} m/s`;

        updateGlobe(coord.lat, coord.lon);
        updateBackground(weather[0].description, isNight);
        drawWeatherIcon(weather[0].description);
    }

    function isNightTime(timezone) {
        const localTime = new Date(Date.now() + timezone * 1000);
        const hours = localTime.getUTCHours();
        return hours < 6 || hours > 18;
    }

    // ==================== 5-DAY FORECAST ====================
    function fetchForecast(location) {
        const url = `${forecastUrl}?q=${location}&appid=${apiKey}&units=metric`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                displayForecast(data);
            })
            .catch(error => {
                console.error('Error fetching forecast:', error);
            });
    }

    function displayForecast(data) {
        forecastCards.innerHTML = '';
        forecastSection.classList.remove('hidden');

        // Get one forecast per day (at noon)
        const dailyForecasts = data.list.filter(item => item.dt_txt.includes('12:00:00'));

        dailyForecasts.slice(0, 5).forEach(forecast => {
            const date = new Date(forecast.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

            const card = document.createElement('div');
            card.className = 'forecast-card';
            card.innerHTML = `
            <div class="day">${dayName}</div>
            <div class="forecast-temp">${Math.round(forecast.main.temp)}°C</div>
            <div class="forecast-desc">${forecast.weather[0].description}</div>
            <div style="font-size: 12px; margin-top: 5px;">💧 ${forecast.main.humidity}%</div>
        `;
            forecastCards.appendChild(card);
        });
    }

    // ==================== CITY COMPARISON ====================
    compareButton.addEventListener('click', () => {
        const compareCity = compareInput.value.trim();
        if (compareCity && currentWeatherData) {
            fetchWeatherForComparison(compareCity);
        }
    });

    function fetchWeatherForComparison(location) {
        const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                if (data.cod === 200) {
                    displayComparison(currentWeatherData, data);
                } else {
                    alert('Comparison city not found');
                }
            })
            .catch(error => {
                console.error('Error fetching comparison data:', error);
            });
    }

    function displayComparison(city1Data, city2Data) {
        comparisonResult.classList.remove('hidden');

        const temp1 = city1Data.main.temp;
        const temp2 = city2Data.main.temp;
        const warmer = temp1 > temp2 ? 'city1' : 'city2';

        comparisonResult.innerHTML = `
        <div class="comparison-card ${warmer === 'city1' ? 'winner' : ''}">
            <h4>${city1Data.name}</h4>
            <div class="comp-temp">${Math.round(temp1)}°C</div>
            <p>${city1Data.weather[0].description}</p>
            <p>💧 ${city1Data.main.humidity}%</p>
        </div>
        <div class="comparison-card ${warmer === 'city2' ? 'winner' : ''}">
            <h4>${city2Data.name}</h4>
            <div class="comp-temp">${Math.round(temp2)}°C</div>
            <p>${city2Data.weather[0].description}</p>
            <p>💧 ${city2Data.main.humidity}%</p>
        </div>
    `;
    }

    // ==================== WEATHER ALERTS ====================
    function checkWeatherAlerts(data) {
        const temp = data.main.temp;
        const condition = data.weather[0].main.toLowerCase();

        let alertMessage = '';

        if (temp > 35) {
            alertMessage = '⚠️ Extreme Heat Warning! Stay hydrated and avoid prolonged sun exposure.';
        } else if (temp < 0) {
            alertMessage = '❄️ Freezing Temperature Alert! Dress warmly and be cautious of icy conditions.';
        } else if (condition.includes('thunder')) {
            alertMessage = '⚡ Thunderstorm Warning! Seek shelter and avoid outdoor activities.';
        } else if (condition.includes('rain') && data.rain && data.rain['1h'] > 10) {
            alertMessage = '🌧️ Heavy Rain Alert! Flooding possible in low-lying areas.';
        }

        if (alertMessage) {
            alertBanner.textContent = alertMessage;
            alertBanner.classList.remove('hidden');
            alertBanner.classList.add('show');
        } else {
            alertBanner.classList.remove('show');
            setTimeout(() => alertBanner.classList.add('hidden'), 300);
        }
    }

    // ==================== THEME TOGGLE ====================
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        const icon = themeToggle.querySelector('.theme-icon');
        icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
        themeToggle.querySelector('.theme-icon').textContent = '☀️';
    }

    // ==================== AUTOCOMPLETE ====================
    const popularCities = [
        'London', 'Paris', 'New York', 'Tokyo', 'Sydney', 'Dubai', 'Singapore',
        'Mumbai', 'Delhi', 'Bangalore', 'Los Angeles', 'Chicago', 'Toronto',
        'Berlin', 'Madrid', 'Rome', 'Amsterdam', 'Barcelona', 'Moscow', 'Beijing'
    ];

    locationInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();

        if (value.length < 2) {
            autocompleteList.classList.add('hidden');
            return;
        }

        const matches = popularCities.filter(city =>
            city.toLowerCase().startsWith(value)
        );

        if (matches.length > 0) {
            autocompleteList.innerHTML = matches.map(city =>
                `<div class="autocomplete-item" data-city="${city}">${city}</div>`
            ).join('');
            autocompleteList.classList.remove('hidden');
        } else {
            autocompleteList.classList.add('hidden');
        }
    });

    autocompleteList.addEventListener('click', (e) => {
        if (e.target.classList.contains('autocomplete-item')) {
            const city = e.target.getAttribute('data-city');
            locationInput.value = city;
            autocompleteList.classList.add('hidden');
            fetchWeather(city);
        }
    });

    // ==================== ERROR HANDLING ====================
    function showError(message) {
        locationElement.textContent = message;
        temperatureElement.textContent = '';
        descriptionElement.textContent = '';
        humidityElement.textContent = '';
        rainElement.textContent = '';
        windElement.textContent = '';
    }

    // ==================== EVENT LISTENERS ====================
    searchButton.addEventListener('click', () => {
        const location = locationInput.value.trim();
        if (location) {
            fetchWeather(location);
            autocompleteList.classList.add('hidden');
        }
    });

    locationInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const location = locationInput.value.trim();
            if (location) {
                fetchWeather(location);
                autocompleteList.classList.add('hidden');
            }
        }
    });

    // Close autocomplete when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
            autocompleteList.classList.add('hidden');
        }
    });

    // ==================== INITIALIZATION ====================
    // Set particle canvas size
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;

    // Initialize globe
    console.log('Initializing globe...');
    initGlobe();

    // Resize particle canvas on window resize
    window.addEventListener('resize', () => {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    });

    console.log('Weather app initialized successfully!');

}); // End DOMContentLoaded wrapper
