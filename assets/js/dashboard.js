// Dashboard specific JavaScript functionality

function initializeDashboard() {
    updateWeatherWidget();
    setupFeatureCardAnimations();
    initializeDailyTips();
    updateUserLocation();
}

function updateWeatherWidget() {
    // Simulate real-time weather updates
    const weatherData = getSimulatedWeather();
    updateWeatherDisplay(weatherData);
    
    // Update every 30 minutes
    setInterval(() => {
        const newWeatherData = getSimulatedWeather();
        updateWeatherDisplay(newWeatherData);
    }, 30 * 60 * 1000);
}

function getSimulatedWeather() {
    const locations = [
        { name: 'Bangalore, Karnataka', lat: 12.9716, lon: 77.5946 },
        { name: 'Salem, Tamil Nadu', lat: 11.6643, lon: 78.1460 },
        { name: 'Nashik, Maharashtra', lat: 19.9975, lon: 73.7898 },
        { name: 'Ludhiana, Punjab', lat: 30.9010, lon: 75.8573 }
    ];
    
    const currentLocation = locations[Math.floor(Math.random() * locations.length)];
    
    const weatherConditions = [
        { icon: '☀️', description: 'Sunny', temp: 28 },
        { icon: '⛅', description: 'Partly Cloudy', temp: 26 },
        { icon: '☁️', description: 'Cloudy', temp: 24 },
        { icon: '🌦️', description: 'Light Rain', temp: 22 },
        { icon: '🌤️', description: 'Mostly Sunny', temp: 29 }
    ];
    
    const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    
    return {
        location: currentLocation.name,
        temperature: condition.temp + Math.round(Math.random() * 6 - 3),
        description: condition.description,
        icon: condition.icon,
        advice: generateWeatherAdvice(condition.description)
    };
}

function updateWeatherDisplay(weatherData) {
    const tempElement = document.getElementById('currentTemp');
    const descElement = document.getElementById('weatherDesc');
    const locationElement = document.getElementById('location');
    const adviceElement = document.getElementById('farmingAdvice');
    const iconElement = document.querySelector('.weather-icon');
    
    if (tempElement) tempElement.textContent = weatherData.temperature + '°C';
    if (descElement) descElement.textContent = weatherData.description;
    if (locationElement) locationElement.textContent = weatherData.location;
    if (adviceElement) adviceElement.textContent = weatherData.advice;
    if (iconElement) iconElement.textContent = weatherData.icon;
}

function generateWeatherAdvice(condition) {
    const adviceMap = {
        'Sunny': [
            'Perfect weather for field work and harvesting',
            'Good day for drying harvested crops',
            'Ideal conditions for pest monitoring'
        ],
        'Partly Cloudy': [
            'Good conditions for most farming activities',
            'Comfortable weather for outdoor work'
        ],
        'Cloudy': [
            'Suitable for transplanting seedlings',
            'Good weather for fertilizer application'
        ],
        'Light Rain': [
            'Great for recently planted crops',
            'Avoid chemical spraying today',
            'Perfect natural irrigation'
        ],
        'Mostly Sunny': [
            'Excellent weather for most farm activities',
            'Good day for crop monitoring'
        ]
    };
    
    const advice = adviceMap[condition] || ['Monitor weather conditions for farming decisions'];
    return advice[Math.floor(Math.random() * advice.length)];
}

function setupFeatureCardAnimations() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach((card, index) => {
        // Staggered animation on load
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
        
        // Click animation
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-8px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            }, 100);
        });
    });
}

function initializeDailyTips() {
    const tips = [
        "Water your crops early morning or late evening to reduce evaporation losses",
        "Regular soil testing helps optimize fertilizer application and improve yields",
        "Intercropping legumes with cereals can improve soil nitrogen naturally",
        "Monitor your crops daily for early detection of pests and diseases",
        "Proper crop rotation maintains soil fertility and breaks pest cycles",
        "Use organic mulch to conserve soil moisture and suppress weeds",
        "Store seeds in cool, dry places to maintain viability for next season",
        "Clean farming equipment after each use to prevent disease spread"
    ];
    
    let currentTipIndex = 0;
    const tipCard = document.querySelector('.tip-card');
    const tipText = document.querySelector('.tip-card p');
    
    if (!tipCard || !tipText) return;
    
    function updateTip() {
        // Fade out
        tipCard.style.opacity = '0.7';
        tipCard.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            // Update content
            tipText.textContent = tips[currentTipIndex];
            
            // Fade in
            tipCard.style.opacity = '1';
            tipCard.style.transform = 'translateY(0)';
            
            currentTipIndex = (currentTipIndex + 1) % tips.length;
        }, 300);
    }
    
    // Initial setup
    updateTip();
    
    // Auto-rotate tips every 8 seconds
    setInterval(updateTip, 8000);
    
    // Manual navigation (optional)
    tipCard.addEventListener('click', updateTip);
}

function updateUserLocation() {
    // Try to get user's location for weather updates
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                // Store location for weather updates
                localStorage.setItem('userLocation', JSON.stringify({ lat, lon }));
                
                // Update location display (simulated)
                updateLocationDisplay(lat, lon);
            },
            function(error) {
                console.log('Location access denied or unavailable');
                // Use default location
                updateLocationDisplay(12.9716, 77.5946); // Bangalore
            }
        );
    }
}

function updateLocationDisplay(lat, lon) {
    // Simulate location detection
    const locations = [
        { name: 'Bangalore, Karnataka', lat: 12.9716, lon: 77.5946 },
        { name: 'Salem, Tamil Nadu', lat: 11.6643, lon: 78.1460 },
        { name: 'Nashik, Maharashtra', lat: 19.9975, lon: 73.7898 },
        { name: 'Ludhiana, Punjab', lat: 30.9010, lon: 75.8573 }
    ];
    
    // Find closest location (simplified)
    let closestLocation = locations[0];
    
    const locationElements = document.querySelectorAll('#location');
    locationElements.forEach(element => {
        if (element) {
            element.textContent = closestLocation.name;
        }
    });
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'index.html' || currentPage === '') {
        initializeDashboard();
    }
});