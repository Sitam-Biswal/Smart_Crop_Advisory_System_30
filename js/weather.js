// Weather Forecast JavaScript

function initializeWeather() {
    updateCurrentWeatherLarge();
    generateForecast();
    updateFarmingAdvice();
    generateWeatherAlerts();
    setupWeatherRefresh();
}

function updateCurrentWeatherLarge() {
    const weatherData = getDetailedWeatherData();
    displayCurrentWeather(weatherData);
}

function getDetailedWeatherData() {
    // Simulate detailed weather data
    const conditions = [
        { icon: '☀️', description: 'Sunny', temp: 32, humidity: 45, wind: 8, rainfall: 0 },
        { icon: '⛅', description: 'Partly Cloudy', temp: 28, humidity: 55, wind: 12, rainfall: 0 },
        { icon: '☁️', description: 'Cloudy', temp: 25, humidity: 65, wind: 15, rainfall: 0 },
        { icon: '🌦️', description: 'Light Rain', temp: 23, humidity: 80, wind: 18, rainfall: 5 },
        { icon: '🌤️', description: 'Mostly Sunny', temp: 30, humidity: 50, wind: 10, rainfall: 0 }
    ];
    
    const currentCondition = conditions[Math.floor(Math.random() * conditions.length)];
    
    return {
        temperature: currentCondition.temp + Math.round(Math.random() * 6 - 3),
        description: currentCondition.description,
        icon: currentCondition.icon,
        humidity: currentCondition.humidity + Math.round(Math.random() * 20 - 10) + '%',
        windSpeed: currentCondition.wind + Math.round(Math.random() * 10 - 5) + ' km/h',
        rainfall: currentCondition.rainfall + Math.round(Math.random() * 3) + ' mm',
        location: 'Bangalore, Karnataka'
    };
}

function displayCurrentWeather(weatherData) {
    const tempElement = document.getElementById('currentTempLarge');
    const descElement = document.getElementById('weatherDescLarge');
    const locationElement = document.getElementById('locationLarge');
    const humidityElement = document.getElementById('humidity');
    const windElement = document.getElementById('windSpeed');
    const rainfallElement = document.getElementById('rainfall');
    const iconElement = document.querySelector('.weather-icon-large');
    
    if (tempElement) tempElement.textContent = weatherData.temperature + '°C';
    if (descElement) descElement.textContent = weatherData.description;
    if (locationElement) locationElement.textContent = weatherData.location;
    if (humidityElement) humidityElement.textContent = weatherData.humidity;
    if (windElement) windElement.textContent = weatherData.windSpeed;
    if (rainfallElement) rainfallElement.textContent = weatherData.rainfall;
    if (iconElement) iconElement.textContent = weatherData.icon;
}

function generateForecast() {
    const forecastGrid = document.getElementById('forecastGrid');
    if (!forecastGrid) return;
    
    const forecast = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        const weatherConditions = [
            { icon: '☀️', desc: 'Sunny', high: 32, low: 22 },
            { icon: '⛅', desc: 'Partly Cloudy', high: 28, low: 20 },
            { icon: '☁️', desc: 'Cloudy', high: 25, low: 18 },
            { icon: '🌦️', desc: 'Light Rain', high: 23, low: 17 },
            { icon: '⛈️', desc: 'Thunderstorm', high: 21, low: 16 },
            { icon: '🌤️', desc: 'Mostly Sunny', high: 30, low: 21 }
        ];
        
        const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        
        forecast.push({
            day: i === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' }),
            date: date.getDate(),
            icon: condition.icon,
            description: condition.desc,
            high: condition.high + Math.round(Math.random() * 6 - 3),
            low: condition.low + Math.round(Math.random() * 6 - 3),
            rainChance: Math.round(Math.random() * 100)
        });
    }
    
    displayForecast(forecast);
}

function displayForecast(forecast) {
    const forecastGrid = document.getElementById('forecastGrid');
    
    const forecastHTML = forecast.map(day => `
        <div class="forecast-card">
            <div class="forecast-day">${day.day}</div>
            <div class="forecast-icon">${day.icon}</div>
            <div class="forecast-temps">
                <span class="temp-high">${day.high}°</span>
                <span class="temp-low">${day.low}°</span>
            </div>
            <div class="forecast-desc">${day.description}</div>
            <div class="rain-chance">${day.rainChance}% rain</div>
        </div>
    `).join('');
    
    forecastGrid.innerHTML = forecastHTML;
    
    // Add animation
    setTimeout(() => {
        const cards = document.querySelectorAll('.forecast-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 100);
}

function updateFarmingAdvice() {
    const adviceElement = document.getElementById('farmingAdviceText');
    if (!adviceElement) return;
    
    const currentWeather = document.getElementById('weatherDescLarge')?.textContent || 'Partly Cloudy';
    const advice = generateDetailedFarmingAdvice(currentWeather);
    
    adviceElement.textContent = advice;
}

function generateDetailedFarmingAdvice(condition) {
    const adviceDatabase = {
        'Sunny': [
            'Perfect day for harvesting mature crops. Dry conditions are ideal for grain crops.',
            'Excellent weather for field preparation and soil cultivation activities.',
            'Good time for pest monitoring as insects are more active in sunny weather.',
            'Consider irrigation for water-sensitive crops as evaporation will be high.',
            'Ideal conditions for drying harvested crops and farm produce.'
        ],
        'Partly Cloudy': [
            'Comfortable conditions for most farming activities including planting and cultivation.',
            'Good weather for transplanting seedlings as plants face less heat stress.',
            'Suitable for fertilizer application as temperature is moderate.',
            'Perfect for equipment maintenance and farm infrastructure work.',
            'Ideal for livestock activities as animals are comfortable.'
        ],
        'Cloudy': [
            'Excellent conditions for transplanting as reduced sunlight minimizes plant stress.',
            'Good day for applying organic fertilizers and compost to fields.',
            'Suitable for pruning and plant maintenance activities.',
            'Monitor weather closely for possible rain within 24-48 hours.',
            'Good time for soil testing and planning next farming cycle.'
        ],
        'Light Rain': [
            'Excellent natural irrigation for recently planted crops and seedlings.',
            'Avoid chemical spraying and fertilizer application during rain.',
            'Perfect time for natural pest control as rain washes away harmful insects.',
            'Check drainage systems in low-lying areas to prevent waterlogging.',
            'Good for soil moisture conservation - delay irrigation if planned.'
        ],
        'Thunderstorm': [
            'Postpone all outdoor farming activities for safety reasons.',
            'Secure farm equipment and protect vulnerable crops with covers.',
            'Check for hail damage after the storm passes.',
            'Monitor fields for waterlogging and ensure proper drainage.',
            'Delay chemical applications until weather clears completely.'
        ],
        'Mostly Sunny': [
            'Excellent weather for most farming operations including harvesting.',
            'Perfect for field work, cultivation, and equipment operation.',
            'Good conditions for crop monitoring and pest surveillance.',
            'Consider irrigation scheduling for water-sensitive crops.',
            'Ideal for post-harvest activities like cleaning and storage.'
        ]
    };
    
    const advice = adviceDatabase[condition] || adviceDatabase['Partly Cloudy'];
    return advice[Math.floor(Math.random() * advice.length)];
}

function generateWeatherAlerts() {
    const alertsContainer = document.getElementById('alertsContainer');
    if (!alertsContainer) return;
    
    const alerts = [];
    
    // Generate random weather alerts
    const possibleAlerts = [
        {
            type: 'info',
            title: 'Moderate Rainfall Expected',
            message: 'Light to moderate rainfall expected in the next 2-3 days. Good for newly planted crops but may delay harvesting activities.',
            icon: 'ℹ️'
        },
        {
            type: 'warning',
            title: 'High Temperature Alert',
            message: 'Temperature expected to rise above 35°C in the next few days. Ensure adequate irrigation for heat-sensitive crops.',
            icon: '⚠️'
        },
        {
            type: 'info',
            title: 'Favorable Growing Conditions',
            message: 'Temperature and humidity levels are ideal for crop growth. Perfect time for field activities.',
            icon: '🌱'
        },
        {
            type: 'warning',
            title: 'Strong Wind Advisory',
            message: 'Wind speeds may reach 25-30 km/h. Secure tall crops and farming equipment.',
            icon: '💨'
        },
        {
            type: 'error',
            title: 'Frost Warning',
            message: 'Temperature may drop below 5°C tonight. Protect sensitive crops from frost damage.',
            icon: '❄️'
        }
    ];
    
    // Select 1-3 random alerts
    const numAlerts = Math.floor(Math.random() * 3) + 1;
    const selectedAlerts = [];
    
    for (let i = 0; i < numAlerts; i++) {
        const randomAlert = possibleAlerts[Math.floor(Math.random() * possibleAlerts.length)];
        if (!selectedAlerts.some(alert => alert.title === randomAlert.title)) {
            selectedAlerts.push(randomAlert);
        }
    }
    
    displayWeatherAlerts(selectedAlerts);
}

function displayWeatherAlerts(alerts) {
    const alertsContainer = document.getElementById('alertsContainer');
    
    const alertsHTML = alerts.map(alert => `
        <div class="alert-card ${alert.type}">
            <div class="alert-icon">${alert.icon}</div>
            <div class="alert-content">
                <h4>${alert.title}</h4>
                <p>${alert.message}</p>
            </div>
        </div>
    `).join('');
    
    alertsContainer.innerHTML = alertsHTML;
    
    // Add animation
    setTimeout(() => {
        const cards = document.querySelectorAll('.alert-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateX(-20px)';
            card.style.transition = 'all 0.4s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }, 200);
}

function setupWeatherRefresh() {
    // Auto-refresh weather data every 30 minutes
    setInterval(() => {
        updateCurrentWeatherLarge();
        updateFarmingAdvice();
    }, 30 * 60 * 1000);
    
    // Add manual refresh button functionality
    const refreshButton = document.createElement('button');
    refreshButton.textContent = '🔄 Refresh';
    refreshButton.className = 'btn btn-secondary';
    refreshButton.style.position = 'fixed';
    refreshButton.style.bottom = '20px';
    refreshButton.style.right = '20px';
    refreshButton.style.zIndex = '1000';
    
    refreshButton.addEventListener('click', function() {
        this.textContent = '🔄 Refreshing...';
        this.disabled = true;
        
        setTimeout(() => {
            updateCurrentWeatherLarge();
            generateForecast();
            updateFarmingAdvice();
            generateWeatherAlerts();
            
            this.textContent = '🔄 Refresh';
            this.disabled = false;
            
            // Show success message
            const toast = document.createElement('div');
            toast.textContent = 'Weather data updated!';
            toast.style.position = 'fixed';
            toast.style.top = '20px';
            toast.style.right = '20px';
            toast.style.background = 'var(--success-green)';
            toast.style.color = 'white';
            toast.style.padding = 'var(--space-md)';
            toast.style.borderRadius = 'var(--radius-md)';
            toast.style.zIndex = '1001';
            
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.remove();
            }, 2000);
        }, 1500);
    });
    
    document.body.appendChild(refreshButton);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'weather.html') {
        initializeWeather();
    }
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeWeather,
        getDetailedWeatherData,
        generateDetailedFarmingAdvice
    };
}