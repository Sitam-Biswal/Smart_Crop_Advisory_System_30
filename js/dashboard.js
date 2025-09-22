// Dashboard specific JavaScript functionality

function initializeDashboard() {
    updateWeatherWidget();
    setupFeatureCardAnimations();
    initializeDailyTips();
    updateUserLocation();
}

function updateWeatherWidget() {
    // Simulate real-time weather updates
    const weatherWidget = document.querySelector('.weather-card');
    if (!weatherWidget) return;
    
    // Get location-based weather (simulated)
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
        humidity: Math.round(Math.random() * 40 + 40) + '%',
        windSpeed: Math.round(Math.random() * 15 + 5) + ' km/h',
        rainfall: Math.round(Math.random() * 10) + ' mm',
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
            'Ideal conditions for pest monitoring',
            'Consider irrigation if soil is dry'
        ],
        'Partly Cloudy': [
            'Good conditions for most farming activities',
            'Comfortable weather for outdoor work',
            'Monitor for weather changes'
        ],
        'Cloudy': [
            'Suitable for transplanting seedlings',
            'Good weather for fertilizer application',
            'Monitor for possible rain'
        ],
        'Light Rain': [
            'Great for recently planted crops',
            'Avoid chemical spraying today',
            'Perfect natural irrigation',
            'Check drainage in low-lying areas'
        ],
        'Mostly Sunny': [
            'Excellent weather for most farm activities',
            'Good day for crop monitoring',
            'Ideal for equipment maintenance'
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
        {
            text: "Water your crops early morning or late evening to reduce evaporation losses",
            category: "irrigation"
        },
        {
            text: "Regular soil testing helps optimize fertilizer application and improve yields",
            category: "soil"
        },
        {
            text: "Intercropping legumes with cereals can improve soil nitrogen naturally",
            category: "sustainability"
        },
        {
            text: "Monitor your crops daily for early detection of pests and diseases",
            category: "monitoring"
        },
        {
            text: "Proper crop rotation maintains soil fertility and breaks pest cycles",
            category: "rotation"
        },
        {
            text: "Use organic mulch to conserve soil moisture and suppress weeds",
            category: "mulching"
        },
        {
            text: "Store seeds in cool, dry places to maintain viability for next season",
            category: "storage"
        },
        {
            text: "Clean farming equipment after each use to prevent disease spread",
            category: "hygiene"
        },
        {
            text: "Plant cover crops during off-season to improve soil health",
            category: "soil health"
        },
        {
            text: "Keep detailed records of farming activities for better planning",
            category: "management"
        }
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
            tipText.textContent = tips[currentTipIndex].text;
            
            // Update background based on category
            const category = tips[currentTipIndex].category;
            updateTipBackground(tipCard, category);
            
            // Fade in
            tipCard.style.opacity = '1';
            tipCard.style.transform = 'translateY(0)';
            
            currentTipIndex = (currentTipIndex + 1) % tips.length;
        }, 300);
    }
    
    function updateTipBackground(card, category) {
        const categoryColors = {
            irrigation: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
            soil: 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)',
            sustainability: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
            monitoring: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
            rotation: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%)',
            mulching: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)',
            storage: 'linear-gradient(135deg, #f1f8e9 0%, #dcedc8 100%)',
            hygiene: 'linear-gradient(135deg, #e8eaf6 0%, #c5cae9 100%)',
            'soil health': 'linear-gradient(135deg, #efebe9 0%, #d7ccc8 100%)',
            management: 'linear-gradient(135deg, #f9fbe7 0%, #f0f4c3 100%)'
        };
        
        card.style.background = categoryColors[category] || 'linear-gradient(135deg, var(--accent-yellow) 0%, #ffeb3b 100%)';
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
                
                // Update location display (simulated reverse geocoding)
                updateLocationDisplay(lat, lon);
            },
            function(error) {
                console.log('Location access denied or unavailable');
                // Use default location
                updateLocationDisplay(12.9716, 77.5946); // Bangalore
            },
            {
                enableHighAccuracy: false,
                timeout: 10000,
                maximumAge: 600000 // 10 minutes
            }
        );
    }
}

function updateLocationDisplay(lat, lon) {
    // Simulate reverse geocoding (in production, use a real geocoding service)
    const locations = [
        { name: 'Bangalore, Karnataka', lat: 12.9716, lon: 77.5946 },
        { name: 'Salem, Tamil Nadu', lat: 11.6643, lon: 78.1460 },
        { name: 'Nashik, Maharashtra', lat: 19.9975, lon: 73.7898 },
        { name: 'Ludhiana, Punjab', lat: 30.9010, lon: 75.8573 }
    ];
    
    // Find closest location (simplified)
    let closestLocation = locations[0];
    let minDistance = calculateDistance(lat, lon, locations[0].lat, locations[0].lon);
    
    locations.forEach(location => {
        const distance = calculateDistance(lat, lon, location.lat, location.lon);
        if (distance < minDistance) {
            minDistance = distance;
            closestLocation = location;
        }
    });
    
    const locationElements = document.querySelectorAll('#location');
    locationElements.forEach(element => {
        if (element) {
            element.textContent = closestLocation.name;
        }
    });
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'index.html' || getCurrentPage() === '') {
        initializeDashboard();
    }
});

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeDashboard,
        getSimulatedWeather,
        generateWeatherAdvice,
        calculateDistance
    };
}