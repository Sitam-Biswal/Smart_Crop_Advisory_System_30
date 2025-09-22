// Main JavaScript - Global Functionality

// Translations object for multi-language support
const translations = {
    en: {
        welcome: "Welcome to Smart Crop Advisory System",
        subtitle: "Your digital farming companion for better crop decisions",
        'crop-recommendation': "Crop Recommendation",
        'crop-rec-desc': "Get personalized crop suggestions based on your soil and climate",
        'weather-forecast': "Weather Forecast",
        'weather-desc': "7-day weather forecast with farming tips",
        'market-prices': "Market Prices",
        'market-desc': "Current crop prices and market trends",
        'pest-disease': "Pest & Disease",
        'pest-desc': "Identify and treat crop pests and diseases",
        'farm-calendar': "Farm Calendar",
        'calendar-desc': "Seasonal planting and harvesting schedule",
        'expert-contact': "Expert Contact",
        'expert-desc': "Connect with agricultural experts and advisors",
        'daily-tips': "Daily Farming Tips",
        tip1: "Water your crops early morning or late evening to reduce evaporation losses",
        'footer-text': "© 2024 Smart Crop Advisory System. Supporting farmers for better harvests."
    },
    hi: {
        welcome: "स्मार्ट फसल सलाहकार प्रणाली में आपका स्वागत है",
        subtitle: "बेहतर फसल निर्णयों के लिए आपका डिजिटल कृषि साथी",
        'crop-recommendation': "फसल सिफारिश",
        'crop-rec-desc': "मिट्टी और जलवायु के आधार पर व्यक्तिगत फसल सुझाव प्राप्त करें",
        'weather-forecast': "मौसम पूर्वानुमान",
        'weather-desc': "खेती की सुझावों के साथ 7-दिन का मौसम पूर्वानुमान",
        'market-prices': "बाजार मूल्य",
        'market-desc': "वर्तमान फसल मूल्य और बाजार रुझान",
        'pest-disease': "कीट और रोग",
        'pest-desc': "फसल कीट और रोगों की पहचान और उपचार करें",
        'farm-calendar': "खेती कैलेंडर",
        'calendar-desc': "मौसमी बुआई और कटाई कार्यक्रम",
        'expert-contact': "विशेषज्ञ संपर्क",
        'expert-desc': "कृषि विशेषज्ञों और सलाहकारों से जुड़ें",
        'daily-tips': "दैनिक खेती सुझाव",
        tip1: "वाष्पीकरण हानि कम करने के लिए सुबह जल्दी या शाम देर से अपनी फसलों को पानी दें",
        'footer-text': "© 2024 स्मार्ट फसल सलाहकार प्रणाली। बेहतर फसल के लिए किसानों का समर्थन।"
    },
    ta: {
        welcome: "ஸ்மார்ட் பயிர் ஆலோசனை அமைப்புக்கு வரவேற்கிறோம்",
        subtitle: "சிறந்த பயிர் முடிவுகளுக்கான உங்கள் டிஜிட்டல் விவசாய துணை",
        'crop-recommendation': "பயிர் பரிந்துரை",
        'crop-rec-desc': "மண் மற்றும் காலநிலையின் அடிப்படையில் தனிப்பட்ட பயிர் பரிந்துரைகளைப் பெறுங்கள்",
        'weather-forecast': "வானிலை முன்னறிவிப்பு",
        'weather-desc': "விவசாய குறிப்புகளுடன் 7-நாள் வானிலை முன்னறிவிப்பு",
        'market-prices': "சந்தை விலைகள்",
        'market-desc': "தற்போதைய பயிர் விலைகள் மற்றும் சந்தை போக்குகள்",
        'pest-disease': "பூச்சி மற்றும் நோய்",
        'pest-desc': "பயிர் பூச்சிகள் மற்றும் நோய்களை அடையாளம் காண்பது மற்றும் சிகிச்சை",
        'farm-calendar': "விவசாய நாட்காட்டி",
        'calendar-desc': "பருவகால விதைப்பு மற்றும் அறுவடை அட்டவணை",
        'expert-contact': "நிபுணர் தொடர்பு",
        'expert-desc': "விவசாய நிபுணர்கள் மற்றும் ஆலோசகர்களுடன் இணைக்கவும்",
        'daily-tips': "தினசரி விவசாய குறிப்புகள்",
        tip1: "ஆவியாதல் இழப்பைக் குறைக்க காலை அல்லது மாலையில் உங்கள் பயிர்களுக்கு நீர் கொடுங்கள்",
        'footer-text': "© 2024 ஸ்மார்ட் பயிர் ஆலோசனை அமைப்பு. சிறந்த அறுவடைக்கு விவசாயிகளுக்கு ஆதரவு."
    }
};

// Current language state
let currentLanguage = 'en';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set up language selector
    setupLanguageSelector();
    
    // Set up navigation
    setupNavigation();
    
    // Update translations
    updateTranslations();
}

function setupLanguageSelector() {
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', function(e) {
            currentLanguage = e.target.value;
            updateTranslations();
            
            // Save language preference
            localStorage.setItem('preferredLanguage', currentLanguage);
        });
        
        // Load saved language preference
        const savedLanguage = localStorage.getItem('preferredLanguage');
        if (savedLanguage && translations[savedLanguage]) {
            currentLanguage = savedLanguage;
            languageSelect.value = currentLanguage;
            updateTranslations();
        }
    }
}

function updateTranslations() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
}

function setupNavigation() {
    // Handle back button
    window.goBack = function() {
        window.history.back();
    };
    
    // Handle page navigation
    window.navigateTo = function(page) {
        window.location.href = page;
    };
}

// Utility functions
function showLoading() {
    return `
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p>Loading...</p>
        </div>
    `;
}

function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    return filename || 'index.html';
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Error saving to localStorage:', e);
        return false;
    }
}

function loadFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Error loading from localStorage:', e);
        return null;
    }
}

// Mock data generators
function generateMockData(type, count = 10) {
    const data = [];
    
    for (let i = 0; i < count; i++) {
        switch(type) {
            case 'crops':
                data.push(generateMockCrop());
                break;
            case 'weather':
                data.push(generateMockWeather());
                break;
            case 'prices':
                data.push(generateMockPrice());
                break;
            case 'pests':
                data.push(generateMockPest());
                break;
        }
    }
    
    return data;
}

function generateMockCrop() {
    const crops = [
        { name: 'Rice', scientific: 'Oryza sativa', icon: '🌾' },
        { name: 'Wheat', scientific: 'Triticum aestivum', icon: '🌾' },
        { name: 'Maize', scientific: 'Zea mays', icon: '🌽' },
        { name: 'Cotton', scientific: 'Gossypium', icon: '🌱' },
        { name: 'Sugarcane', scientific: 'Saccharum officinarum', icon: '🎋' }
    ];
    
    return crops[Math.floor(Math.random() * crops.length)];
}

function generateMockWeather() {
    const descriptions = [
        'Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Overcast'
    ];
    
    return {
        day: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
        icon: ['🌞', '⛅', '☁️', '🌦️', '⛈️'][Math.floor(Math.random() * 5)],
        high: Math.round(Math.random() * 15 + 25),
        low: Math.round(Math.random() * 10 + 15),
        description: descriptions[Math.floor(Math.random() * descriptions.length)]
    };
}

function generateMockPrice() {
    const crops = ['Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane'];
    const basePrice = Math.round(Math.random() * 2000 + 1000);
    const change = Math.round((Math.random() - 0.5) * 200);
    
    return {
        crop: crops[Math.floor(Math.random() * crops.length)],
        price: basePrice,
        change: change,
        trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable'
    };
}